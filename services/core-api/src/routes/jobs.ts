import { Router } from 'express';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { validateRequest } from '../middleware/validation.js';

const router = Router();

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Schema for job matching request
const findMatchesSchema = z.object({
  userId: z.string().uuid(),
  limit: z.number().min(1).max(20).default(6),
  filters: z.object({
    location: z.string().optional(),
    workType: z.enum(['remote', 'hybrid', 'onsite']).optional(),
    salaryMin: z.number().optional(),
  }).optional()
});

// GET /api/jobs - Get all jobs
router.get('/', async (req, res, next) => {
  try {
    const { data: jobs, error } = await supabase
      .from('jobs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) throw error;

    res.json({ jobs });
  } catch (error) {
    next(error);
  }
});

// POST /api/jobs/find-matches - Find job matches for a user
router.post('/find-matches', validateRequest(findMatchesSchema), async (req, res, next) => {
  try {
    const { userId, limit, filters } = req.body;

    // Get user profile and preferences
    const { data: userProfile, error: profileError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (profileError) throw profileError;

    // For now, return mock matches
    // TODO: Implement actual AI matching logic
    const { data: jobs, error: jobsError } = await supabase
      .from('jobs')
      .select('*')
      .limit(limit);

    if (jobsError) throw jobsError;

    // Add mock match scores
    const jobsWithScores = jobs.map(job => ({
      ...job,
      matchScore: Math.floor(Math.random() * 40) + 60, // 60-100%
      keyMatches: [
        'Skills match',
        'Location preference',
        'Salary range'
      ]
    }));

    // Update usage tracking
    await supabase
      .from('users')
      .update({
        monthly_job_matches_used: userProfile.monthly_job_matches_used + 1
      })
      .eq('id', userId);

    res.json({
      matches: jobsWithScores,
      usage: {
        used: userProfile.monthly_job_matches_used + 1,
        limit: userProfile.monthly_job_matches_limit
      }
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/jobs/initial-search - Initial job search
router.post('/initial-search', async (req, res, next) => {
  try {
    const { query, location } = req.body;

    const { data: jobs, error } = await supabase
      .from('jobs')
      .select('*')
      .ilike('title', `%${query}%`)
      .limit(20);

    if (error) throw error;

    res.json({ jobs });
  } catch (error) {
    next(error);
  }
});

export { router as jobRoutes };