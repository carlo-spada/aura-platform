import { Router } from 'express';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { validateRequest } from '../middleware/validation.js';

const router = Router();

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Schema for creating application
const createApplicationSchema = z.object({
  userId: z.string().uuid(),
  jobId: z.string().uuid(),
  status: z.enum(['saved', 'applied', 'interviewing', 'offer', 'rejected']).default('saved')
});

// GET /api/applications/:userId - Get user's applications
router.get('/:userId', async (req, res, next) => {
  try {
    const { userId } = req.params;

    const { data: applications, error } = await supabase
      .from('applications')
      .select(`
        *,
        job:jobs(*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ applications });
  } catch (error) {
    next(error);
  }
});

// POST /api/applications - Create new application
router.post('/', validateRequest(createApplicationSchema), async (req, res, next) => {
  try {
    const { userId, jobId, status } = req.body;

    const { data: application, error } = await supabase
      .from('applications')
      .insert({
        user_id: userId,
        job_id: jobId,
        status,
        applied: status === 'applied'
      })
      .select()
      .single();

    if (error) throw error;

    res.json({ application });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/applications/:id - Update application status
router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { data: application, error } = await supabase
      .from('applications')
      .update({
        status,
        applied: status === 'applied'
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    res.json({ application });
  } catch (error) {
    next(error);
  }
});

export { router as applicationRoutes };