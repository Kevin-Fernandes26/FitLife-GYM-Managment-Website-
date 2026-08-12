import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, registerTrainer } from "../../api";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Client");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    age: "",
    height: "",
    weight: "",
    gender: "",
    fitnessLevel: "",
    goal: "",
    experience: "",
    speciality: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });

    setMessage("");
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (
      !/(?=.*[a-z])/.test(formData.password) ||
      !/(?=.*[A-Z])/.test(formData.password) ||
      !/(?=.*\d)/.test(formData.password) ||
      !/(?=.*[@$!%*?&])/.test(formData.password)
    ) {
      newErrors.password =
        "Must include uppercase, lowercase, number & special character";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    const age = Number(formData.age);
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (!Number.isInteger(age) || age < 12 || age > 100) {
      newErrors.age = "Age must be between 12 and 100";
    }

    if (!formData.height) {
      newErrors.height = "Height is required";
    }

    if (!formData.weight) {
      newErrors.weight = "Weight is required";
    }

    if (!formData.gender) {
      newErrors.gender = "Select gender";
    }

    if (!formData.fitnessLevel) {
      newErrors.fitnessLevel = "Select fitness level";
    }

    if (!formData.goal) {
      newErrors.goal = "Select goal";
    }

    if (role === "Trainer") {
      if (!formData.experience) {
        newErrors.experience = "Select experience";
      }

      if (!formData.speciality) {
        newErrors.speciality = "Select speciality";
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();

    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    setLoading(true);
    setMessage("");

    try {

      if (role === "Client") {

        const userData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          age: Number(formData.age),
          height: Number(formData.height),
          weight: Number(formData.weight),
          gender: formData.gender,
          fitnessLevel: formData.fitnessLevel,
          goal: formData.goal,
          role: "USER",
        };

        const response = await registerUser(userData);

        const result = response.data;

        if (
          typeof result === "string" &&
          result.toLowerCase().includes("already exists")
        ) {
          setMessage(result);
          return;
        }

      } else {

        const trainerData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          age: Number(formData.age),
          specialization: formData.speciality,
          yearsOfExperience: Number(formData.experience),
          qualification: "",
          bio: "",
        };

        await registerTrainer(trainerData);
      }

      alert("Registration Successful!");

      navigate("/login");

          } catch (error) {

      console.error(error);

      if (error.response) {
        setMessage(
          error.response.data.message ||
          error.response.data ||
          "Registration Failed"
        );
      } else {
        setMessage("Unable to connect to server.");
      }

    } finally {

      setLoading(false);

    }
  };

  return (
    <main className="auth-page">
      <section className="auth-layout register-container">
        <aside className="auth-intro">
          <Link className="auth-brand" to="/"><span>F</span> FIT<span>LIFE</span></Link>
          <div>
            <p className="auth-eyebrow">Start today</p>
            <h1>Build your<br /><em>best self.</em></h1>
            <p className="auth-intro-copy">Create your profile and get a personalised home for every workout, goal, and milestone.</p>
          </div>
          <div className="auth-benefits"><p><span>✓</span> Personalised fitness journey</p><p><span>✓</span> Progress built around you</p><p><span>✓</span> Expert support when you need it</p></div>
        </aside>
        <div className="register-wrapper">

        <Link className="auth-mobile-brand" to="/"><span>F</span> FIT<span>LIFE</span></Link>
        <p className="auth-eyebrow register-eyebrow">Create your account</p>

        <div className="role-tabs">
          <div
            className={`tab ${role === "Client" ? "active" : ""}`}
            onClick={() => {
              setRole("Client");
              setMessage("");
            }}
          >
            Client
          </div>

          <div
            className={`tab ${role === "Trainer" ? "active" : ""}`}
            onClick={() => {
              setRole("Trainer");
              setMessage("");
            }}
          >
            Trainer
          </div>
        </div>

        <div className="register-box">

          <h2>Join FitLife</h2>
          <p className="auth-subtitle">{role === "Client" ? "Tell us a little about your fitness goals." : "Set up your professional trainer profile."}</p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
            {errors.firstName && (
              <p className="error-text">{errors.firstName}</p>
            )}

            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
            {errors.lastName && (
              <p className="error-text">{errors.lastName}</p>
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="error-text">{errors.email}</p>
            )}

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && (
              <p className="error-text">{errors.phone}</p>
            )}

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <p className="error-text">{errors.confirmPassword}</p>
            )}

            <input
              type="number"
              name="age"
              placeholder="Age"
              min="12"
              max="100"
              step="1"
              value={formData.age}
              onChange={handleChange}
            />
            {errors.age && (
              <p className="error-text">{errors.age}</p>
            )}

            <input
              type="number"
              name="height"
              placeholder="Height (cm)"
              value={formData.height}
              onChange={handleChange}
            />
            {errors.height && (
              <p className="error-text">{errors.height}</p>
            )}

            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
            />
            {errors.weight && (
              <p className="error-text">{errors.weight}</p>
            )}

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>

            {errors.gender && (
              <p className="error-text">{errors.gender}</p>
            )}

            <select
              name="fitnessLevel"
              value={formData.fitnessLevel}
              onChange={handleChange}
            >
              <option value="">Select Fitness Level</option>
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </select>

            {errors.fitnessLevel && (
              <p className="error-text">{errors.fitnessLevel}</p>
            )}

            <select
              name="goal"
              value={formData.goal}
              onChange={handleChange}
            >
              <option value="">Select Goal</option>
              <option value="WEIGHT_LOSS">Weight Loss</option>
              <option value="MUSCLE_GAIN">Muscle Gain</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>

            {errors.goal && (
              <p className="error-text">{errors.goal}</p>
            )}

            {role === "Trainer" && (
              <>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                >
                  <option value="">Select Experience</option>

                  {[...Array(21).keys()].map((year) => (
                    <option key={year} value={year}>
                      {year} {year === 1 ? "Year" : "Years"}
                    </option>
                  ))}
                </select>

                {errors.experience && (
                  <p className="error-text">{errors.experience}</p>
                )}

                <select
                  name="speciality"
                  value={formData.speciality}
                  onChange={handleChange}
                >
                  <option value="">Select Speciality</option>
                  <option value="WEIGHT_LOSS">Weight Loss</option>
                  <option value="MUSCLE_GAIN">Muscle Gain</option>
                  <option value="STRENGTH">Strength</option>
                  <option value="BODYBUILDING">Bodybuilding</option>
                  <option value="CARDIO">Cardio</option>
                  <option value="CROSSFIT">CrossFit</option>
                  <option value="YOGA">Yoga</option>
                  <option value="POWERLIFTING">Powerlifting</option>
                </select>

                {errors.speciality && (
                  <p className="error-text">{errors.speciality}</p>
                )}
              </>
            )}

            {message && (
              <p className="error-text">{message}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>

          </form>

          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>

        </div>

      </div>
      </section>
    </main>
  );
}

export default Register;
