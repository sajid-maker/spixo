import React, { useState } from 'react';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return strength;
  };

  const getPasswordStrengthLabel = (strength) => {
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['text-red-600', 'text-orange-600', 'text-yellow-600', 'text-green-600'];
    const bgColors = ['bg-red-600', 'bg-orange-600', 'bg-yellow-600', 'bg-green-600'];

    return {
      label: labels[strength - 1] || 'Weak',
      color: colors[strength - 1] || colors[0],
      bgColor: bgColors[strength - 1] || bgColors[0],
    };
  };

  const passwordStrength = calculatePasswordStrength(formData.password);
  const strengthInfo = getPasswordStrengthLabel(passwordStrength);

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleBack = () => setStep(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setIsLoading(true);
    setErrors({});

    const { email, password, firstName, lastName } = formData;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    });

    setIsLoading(false);

    if (error) {
      setErrors({ email: error.message });
      return;
    }

    console.log('Registered user:', data.user);
    alert('Account created! Check your email to confirm.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-4 shadow-lg">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-600">Join us and start your learning journey</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className={`text-sm font-medium ${step >= 1 ? 'text-purple-600' : 'text-gray-400'}`}>
              Personal Info
            </span>
            <span className={`text-sm font-medium ${step >= 2 ? 'text-purple-600' : 'text-gray-400'}`}>
              Security
            </span>
          </div>
          <div className="flex space-x-2">
            <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-200'}`} />
            <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-200'}`} />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-5">
                {/* First Name */}
                <Input label="First Name" icon={User} name="firstName" value={formData.firstName} onChange={handleChange} error={errors.firstName} />
                {/* Last Name */}
                <Input label="Last Name" icon={User} name="lastName" value={formData.lastName} onChange={handleChange} error={errors.lastName} />
                {/* Email */}
                <Input label="Email Address" icon={Mail} name="email" value={formData.email} onChange={handleChange} error={errors.email} />

                <button type="button" onClick={handleNext} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-medium flex items-center justify-center">
                  Next Step <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                {/* Password */}
                <PasswordField
                  label="Password"
                  value={formData.password}
                  show={showPassword}
                  toggle={() => setShowPassword(!showPassword)}
                  onChange={handleChange}
                  name="password"
                  error={errors.password}
                />

                {/* Strength */}
                {formData.password && (
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Password strength</span>
                      <span className={strengthInfo.color}>{strengthInfo.label}</span>
                    </div>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className={`flex-1 h-1 rounded ${i <= passwordStrength ? strengthInfo.bgColor : 'bg-gray-200'}`} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Confirm */}
                <PasswordField
                  label="Confirm Password"
                  value={formData.confirmPassword}
                  show={showConfirmPassword}
                  toggle={() => setShowConfirmPassword(!showConfirmPassword)}
                  onChange={handleChange}
                  name="confirmPassword"
                  error={errors.confirmPassword}
                />

                {/* Terms */}
                <label className="flex items-start text-sm">
                  <input type="checkbox" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange} className="mt-1 mr-2" />
                  I agree to the Terms & Privacy Policy
                </label>
                {errors.agreeToTerms && <p className="text-sm text-red-600">{errors.agreeToTerms}</p>}

                <div className="flex gap-3">
                  <button type="button" onClick={handleBack} className="flex-1 bg-gray-100 py-3 rounded-lg">
                    <ArrowLeft className="inline mr-2 w-5 h-5" />
                    Back
                  </button>
                  <button type="submit" disabled={isLoading} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg">
                    {isLoading ? 'Creating...' : 'Create Account'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

/* ---------- Small reusable inputs ---------- */

function Input({ label, icon: Icon, error, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
        <input {...props} className={`w-full pl-10 py-3 border rounded-lg ${error ? 'border-red-300' : 'border-gray-300'}`} />
      </div>
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}

function PasswordField({ label, show, toggle, error, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <div className="relative">
        <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
        <input type={show ? 'text' : 'password'} {...props} className={`w-full pl-10 pr-12 py-3 border rounded-lg ${error ? 'border-red-300' : 'border-gray-300'}`} />
        <button type="button" onClick={toggle} className="absolute right-3 top-3.5">
          {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}
