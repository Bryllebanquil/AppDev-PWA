import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'

const registrationSteps = [
  'Accept the terms and conditions',
  'Provide applicant information',
  'Verify your email address',
  'Review the registration details',
  'Create a password',
  'Submit and save the confirmation',
]

function AppHeader({ compact = false }) {
  return (
    <header className={compact ? 'app-header compact' : 'app-header'}>
      <div className="brand-mark" aria-hidden="true">SSS</div>
      <div>
        <p className="country">Republic of the Philippines</p>
        <p className="agency">SOCIAL SECURITY SYSTEM</p>
      </div>
    </header>
  )
}

function IntroPage() {
  const navigate = useNavigate()

  return (
    <main className="page intro-page">
      <AppHeader />
      <section className="intro-card" aria-labelledby="intro-title">
        <p className="eyebrow">My.SSS Online Registration</p>
        <h1 id="intro-title">PERSONAL RECORD</h1>
        <p className="instruction">
          Please complete the following registration process before visiting an SSS branch.
        </p>

        <ol className="steps">
          {registrationSteps.map((step, index) => (
            <li key={step}>
              <span className="step-number">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button className="primary-button" type="button" onClick={() => navigate('/register')}>
          Start Registration
        </button>
      </section>
    </main>
  )
}

const initialForm = {
  firstName: '',
  middleName: '',
  lastName: '',
  suffix: '',
  birthDate: '',
  sex: '',
  civilStatus: '',
  email: '',
  mobile: '',
  address: '',
}

function RegistrationPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.firstName.trim()) nextErrors.firstName = 'Enter your first name.'
    if (!form.lastName.trim()) nextErrors.lastName = 'Enter your last name.'
    if (!form.birthDate) nextErrors.birthDate = 'Enter your birth date.'
    if (!form.sex) nextErrors.sex = 'Select your sex.'
    if (!form.civilStatus) nextErrors.civilStatus = 'Select your civil status.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!/^(\+?63|0)9\d{9}$/.test(form.mobile.replace(/\s/g, ''))) {
      nextErrors.mobile = 'Enter a valid mobile number.'
    }
    if (!form.address.trim()) nextErrors.address = 'Enter your address.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    setSubmitted(false)
    if (validate()) setSubmitted(true)
  }

  return (
    <main className="page form-page">
      <AppHeader compact />
      <section className="form-card" aria-labelledby="form-title">
        <button className="back-button" type="button" onClick={() => navigate('/')}>
          <span aria-hidden="true">←</span> Back
        </button>
        <p className="eyebrow">Step 2 of 6</p>
        <h1 id="form-title">Registrant Record Verification</h1>

        {submitted && (
          <div className="success-message" role="status">
            Registration details validated successfully.
          </div>
        )}

        <form onSubmit={submit} noValidate>
          <fieldset>
            <legend>Applicant Information</legend>

            <div className="form-grid">
              <label>
                First name <span aria-hidden="true">*</span>
                <input name="firstName" value={form.firstName} onChange={updateField} aria-invalid={!!errors.firstName} />
                {errors.firstName && <small>{errors.firstName}</small>}
              </label>
              <label>
                Middle name
                <input name="middleName" value={form.middleName} onChange={updateField} />
              </label>
              <label>
                Last name <span aria-hidden="true">*</span>
                <input name="lastName" value={form.lastName} onChange={updateField} aria-invalid={!!errors.lastName} />
                {errors.lastName && <small>{errors.lastName}</small>}
              </label>
              <label>
                Suffix
                <input name="suffix" value={form.suffix} onChange={updateField} placeholder="e.g. Jr." />
              </label>
              <label>
                Date of birth <span aria-hidden="true">*</span>
                <input type="date" name="birthDate" value={form.birthDate} onChange={updateField} aria-invalid={!!errors.birthDate} />
                {errors.birthDate && <small>{errors.birthDate}</small>}
              </label>
              <label>
                Sex <span aria-hidden="true">*</span>
                <select name="sex" value={form.sex} onChange={updateField} aria-invalid={!!errors.sex}>
                  <option value="">Select</option>
                  <option>Female</option>
                  <option>Male</option>
                </select>
                {errors.sex && <small>{errors.sex}</small>}
              </label>
              <label>
                Civil status <span aria-hidden="true">*</span>
                <select name="civilStatus" value={form.civilStatus} onChange={updateField} aria-invalid={!!errors.civilStatus}>
                  <option value="">Select</option>
                  <option>Single</option>
                  <option>Married</option>
                  <option>Widowed</option>
                  <option>Separated</option>
                </select>
                {errors.civilStatus && <small>{errors.civilStatus}</small>}
              </label>
              <label>
                Email address <span aria-hidden="true">*</span>
                <input type="email" name="email" value={form.email} onChange={updateField} aria-invalid={!!errors.email} />
                {errors.email && <small>{errors.email}</small>}
              </label>
              <label>
                Mobile number <span aria-hidden="true">*</span>
                <input type="tel" name="mobile" value={form.mobile} onChange={updateField} placeholder="0912 345 6789" aria-invalid={!!errors.mobile} />
                {errors.mobile && <small>{errors.mobile}</small>}
              </label>
              <label className="full-width">
                Address <span aria-hidden="true">*</span>
                <input name="address" value={form.address} onChange={updateField} aria-invalid={!!errors.address} />
                {errors.address && <small>{errors.address}</small>}
              </label>
            </div>
          </fieldset>

          <div className="form-actions">
            <button className="primary-button" type="submit">Validate & Submit</button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IntroPage />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
