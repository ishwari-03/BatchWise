import Company from '../models/Company.model.js';
import Post from '../models/Post.model.js';

export const getCompanies = async (req, res, next) => {
  try {
    const { search, industry, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }
    if (industry) {
      filter.industry = industry;
    }

    const pageCount = Number(page);
    const limitCount = Number(limit);

    const companies = await Company.find(filter)
      .sort({ name: 1 })
      .skip((pageCount - 1) * limitCount)
      .limit(limitCount)
      .populate('experienceCount') // From virtual
      .lean();

    const total = await Company.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        companies,
        total,
        currentPage: pageCount,
        totalPages: Math.ceil(total / limitCount)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanyById = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate('experienceCount')
      .lean();

    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }

    // fetch recent experiences
    const recentExperiences = await Post.find({ company: company._id, type: 'experience' })
      .populate('author', 'name college batch avatar')
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    // mask anonymous
    recentExperiences.forEach(post => {
      if (post.isAnonymous && post.author) {
        post.author = { name: 'Anonymous', _id: null, avatar: null };
      }
    });

    res.status(200).json({
      success: true,
      data: {
        ...company,
        recentExperiences
      }
    });
  } catch (error) {
    next(error);
  }
};

export const createCompany = async (req, res, next) => {
  try {
    const { name, description, industry, rolesOffered } = req.body;

    const existingCompany = await Company.findOne({ name });
    if (existingCompany) {
      return res.status(400).json({ success: false, message: 'Company already exists' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const company = new Company({
      name,
      slug,
      description,
      industry,
      rolesOffered,
      logo: name.charAt(0).toUpperCase(),
      createdBy: req.user.id
    });

    await company.save();

    res.status(201).json({ success: true, data: company, message: 'Company created' });
  } catch (error) {
    next(error);
  }
};
