import { db } from '../config/db.js';
import { auditLogs } from '../config/schema.js';

export function auditMiddleware(action, resource) {
  return async (req, res, next) => {
    const originalJson = res.json.bind(res);
    
    res.json = function(data) {
      if (req.user) {
        const resourceId = req.params.id ? parseInt(req.params.id) : null;
        
        db.insert(auditLogs).values({
          userId: req.user.userId,
          action,
          resource,
          resourceId,
          details: { method: req.method, path: req.path },
          ipAddress: req.ip
        }).catch(err => console.error('Audit log error:', err));
      }
      
      return originalJson(data);
    };
    
    next();
  };
}
