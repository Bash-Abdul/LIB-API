// middleware/validate.js
export default function validate(schema) {
    return (req, res, next) => {
      // console.log('validate middleware running, body:', req.body)
      const result = schema.safeParse(req.body)
      // console.log('validation result:', result)
  
      if (!result.success) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'request validation failed',
            fields: result.error.issues.map(err => ({
              field: err.path.join('.'),
              message: err.message
            }))
          }
        })
      }
  
      req.body = result.data
      next()
    }
  }
  