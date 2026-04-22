import Community from '../models/Community.model.js';
import Post from '../models/Post.model.js';

export const getCommunities = async (req, res, next) => {
  try {
    const { college } = req.query;
    const filter = {};
    if (college) filter.college = college;

    const communities = await Community.find(filter).sort({ memberCount: -1 }).lean();

    res.status(200).json({ success: true, data: communities });
  } catch (error) {
    next(error);
  }
};

export const getCommunityById = async (req, res, next) => {
  try {
    const community = await Community.findById(req.params.id).lean();
    if (!community) {
      return res.status(404).json({ success: false, message: 'Community not found' });
    }

    const recentPosts = await Post.find({ community: community._id })
      .populate('author', 'name college batch avatar')
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    recentPosts.forEach(post => {
      if (post.isAnonymous && post.author) {
        post.author = { name: 'Anonymous', _id: null, avatar: null };
      }
    });

    res.status(200).json({
      success: true,
      data: {
        ...community,
        recentPosts
      }
    });
  } catch (error) {
    next(error);
  }
};

export const createCommunity = async (req, res, next) => {
  try {
    const { name, description, college } = req.body;

    const existing = await Community.findOne({ name, college });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Community already exists in this college' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now();

    const community = new Community({
      name,
      slug,
      description,
      college,
      createdBy: req.user.id,
      members: [req.user.id],
      memberCount: 1
    });

    await community.save();

    res.status(201).json({ success: true, data: community, message: 'Community created' });
  } catch (error) {
    next(error);
  }
};

export const joinCommunity = async (req, res, next) => {
  try {
    const community = await Community.findById(req.params.id);
    if (!community) {
      return res.status(404).json({ success: false, message: 'Community not found' });
    }

    if (community.members.includes(req.user.id)) {
      return res.status(400).json({ success: false, message: 'Already a member' });
    }

    community.members.push(req.user.id);
    community.memberCount += 1;
    await community.save();

    res.status(200).json({ success: true, message: 'Joined community' });
  } catch (error) {
    next(error);
  }
};

export const leaveCommunity = async (req, res, next) => {
  try {
    const community = await Community.findById(req.params.id);
    if (!community) {
      return res.status(404).json({ success: false, message: 'Community not found' });
    }

    if (!community.members.includes(req.user.id)) {
      return res.status(400).json({ success: false, message: 'Not a member' });
    }

    community.members.pull(req.user.id);
    community.memberCount -= 1;
    await community.save();

    res.status(200).json({ success: true, message: 'Left community' });
  } catch (error) {
    next(error);
  }
};
