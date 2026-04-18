const validate = (schema) => (req, res, next) => {
	// const reqInfo = req.body;
	// console.log(reqInfo);

	// validate
	const { error, value } = schema.validate(req.body, {
		abortEarly: false,
	});

	if (error) {
		return res.status(400).json({
			message: "Validation error",
			errors: error.details.map((err) => err.message),
		});
	}

	req.body = value; // sanitized data
	// call next middleware
	next();
};

export default validate;
