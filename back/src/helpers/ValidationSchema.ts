import { Meta, ParamSchema } from 'express-validator'

const errorMessages = {
  REQUIRED: 'error-required',
  MAXLENGTH: 'error-maxlength',
  INVALID: 'error-invalid'
}

export const name: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isLength: {
    options: { max: 30 },
    errorMessage: errorMessages.MAXLENGTH
  }
}

export const firstName = name

export const lastName = name

export const city = name

export const topic = name

export const company: ParamSchema = {
  exists: {
    if: (_: unknown, { req }: Meta) => req.body.isCompany === 'true'
  },
  ...lastName
}

export const address1: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isLength: {
    options: { max: 40 },
    errorMessage: errorMessages.MAXLENGTH
  }
}

export const phone = name

export const message: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isLength: {
    options: { max: 300 },
    errorMessage: errorMessages.MAXLENGTH
  }
}
export const terms: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  }
}

export const email: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isEmail: {
    errorMessage: errorMessages.INVALID
  }
}

export const username: ParamSchema = email

export const password: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isStrongPassword: {
    errorMessage: errorMessages.INVALID
  }
}

export const confirmPassword: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isStrongPassword: {
    errorMessage: errorMessages.INVALID
  },
  custom: {
    errorMessage: errorMessages.INVALID,
    options: (value, { req }) => value === req.body.password
  }
}

export const public_user_id: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isAlphanumeric: {
    errorMessage: errorMessages.INVALID,
    bail: true
  },
  isLength: {
    errorMessage: errorMessages.INVALID,
    options: {
      max: 6,
      min: 6
    },
    bail: true
  }
}

export const token: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isAlphanumeric: {
    errorMessage: errorMessages.INVALID,
    bail: true
  },
  isLength: {
    errorMessage: errorMessages.INVALID,
    options: {
      max: 16,
      min: 16
    },
    bail: true
  }
}

export const captcha: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isAlphanumeric: {
    errorMessage: errorMessages.INVALID,
    bail: true
  },
  isLength: {
    errorMessage: errorMessages.INVALID,
    options: {
      max: 4,
      min: 4
    },
    bail: true
  },
  custom: {
    errorMessage: errorMessages.INVALID,
    options: (value, { req }) => value === req.session.captcha
  }
}

export const country: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isAlpha: {
    errorMessage: errorMessages.INVALID,
    bail: true
  },
  isLength: {
    errorMessage: errorMessages.INVALID,
    options: {
      max: 2,
      min: 2
    },
    bail: true
  }
}

export const isCompany: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isIn: {
    errorMessage: errorMessages.INVALID,
    options: [['false', 'true']]
  }
}

export const url: ParamSchema = {
  notEmpty: {
    errorMessage: errorMessages.REQUIRED,
    bail: true
  },
  isURL: {
    errorMessage: errorMessages.INVALID,
    options: {
      protocols: ['http', 'https']
    }
  }
}
