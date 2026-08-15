import { useState } from 'react'
import './App.css'

const initialValues = {
  nombre: '',
  email: '',
  password: '',
  edad: '',
}

function validateField(name, value, values) {
  switch (name) {
    case 'nombre':
      if (!value.trim()) return 'El nombre es obligatorio.'
      if (value.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres.'
      return ''
    case 'email':
      if (!value.trim()) return 'El correo es obligatorio.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'El correo no tiene un formato válido.'
      return ''
    case 'password':
      if (!value) return 'La contraseña es obligatoria.'
      if (value.length < 6) return 'La contraseña debe tener al menos 6 caracteres.'
      return ''
    case 'edad':
      if (!value) return 'La edad es obligatoria.'
      if (Number.isNaN(Number(value)) || Number(value) < 18) return 'Debes ser mayor de edad (18+).'
      return ''
    default:
      return ''
  }
}

function validateAll(values) {
  const errors = {}
  Object.keys(values).forEach((name) => {
    errors[name] = validateField(name, values[name], values)
  })
  return errors
}

function App() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    const newValues = { ...values, [name]: value }
    setValues(newValues)
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value, newValues) }))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const allErrors = validateAll(values)
    setErrors(allErrors)
    setTouched({ nombre: true, email: true, password: true, edad: true })

    const hasErrors = Object.values(allErrors).some((msg) => msg !== '')
    if (!hasErrors) {
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setSubmitted(false)
  }

  const isFieldInvalid = (name) => touched[name] && errors[name]

  return (
    <div className="page">
      <div className="card">
        <h1>Actividad 4 – Formulario controlado</h1>
        <p className="subtitle">
          Formulario con componentes controlados (<code>useState</code>) y validación inmediata.
        </p>

        {submitted ? (
          <div className="success">
            <h2>¡Formulario enviado con éxito!</h2>
            <p>Gracias, {values.nombre}. Tus datos fueron validados correctamente.</p>
            <button type="button" onClick={handleReset}>
              Enviar otro formulario
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={values.nombre}
                onChange={handleChange}
                onBlur={handleBlur}
                className={isFieldInvalid('nombre') ? 'invalid' : ''}
                placeholder="Ej: Sara Mendoza"
              />
              {isFieldInvalid('nombre') && <span className="error">{errors.nombre}</span>}
            </div>

            <div className="field">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={isFieldInvalid('email') ? 'invalid' : ''}
                placeholder="correo@ejemplo.com"
              />
              {isFieldInvalid('email') && <span className="error">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={isFieldInvalid('password') ? 'invalid' : ''}
                placeholder="Mínimo 6 caracteres"
              />
              {isFieldInvalid('password') && <span className="error">{errors.password}</span>}
            </div>

            <div className="field">
              <label htmlFor="edad">Edad</label>
              <input
                id="edad"
                name="edad"
                type="number"
                value={values.edad}
                onChange={handleChange}
                onBlur={handleBlur}
                className={isFieldInvalid('edad') ? 'invalid' : ''}
                placeholder="Ej: 20"
              />
              {isFieldInvalid('edad') && <span className="error">{errors.edad}</span>}
            </div>

            <div className="actions">
              <button type="submit">Enviar</button>
              <button type="button" className="secondary" onClick={handleReset}>
                Limpiar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default App
