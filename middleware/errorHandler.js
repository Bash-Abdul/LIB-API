export default function errorHandler(err, req, res, _next) {
    console.error(err)

    if (err.isOperational){
        return res.status(err.statusCode).json({
            success: false,
            error: {
              message: err.message
            }
          })
    }

    res.status(500).json({
        success: false,
        error:{
            message: 'Something went wrong'
        }
    })
}