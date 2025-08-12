module.exports = (schema) => {
    return (req, res, next) => {
        const dataToValidate = {
            ...req.body,
            ...req.query
        };

        const { error } = schema.validate(dataToValidate, { abortEarly: false });
        if (error) {
            const errorMessages = error.details.map(detail => detail.message);
            return res.status(400).json({
                message: 'Validation error',
                errors: errorMessages
            });
        }
        next();
    }
}



























// module.exports = (schema) => {
//     return (req, res, next) => {
//         const { error } = schema.validate(req.body, { abortEarly: false })
//         if (error) {
//             const errorMessages = error.details.map(detail => detail.message)
//             return res.status(400).json({
//                 message: 'Validation error',
//                 errors: errorMessages
//             })
//         }
//         next()
//     }
// }