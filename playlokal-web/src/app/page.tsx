"use client";
import { useState, FormEvent } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [birthday, setBirthday] = useState("");
  const [heightUnit, setHeightUnit] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [address, setAddress] = useState("");
  const [socials, setSocials] = useState("");
  const [foundOut, setFoundOut] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log({
      email,
      firstName,
      lastName,
      phone,
      gender,
      birthday,
      heightUnit,
      heightCm,
      feet,
      inches,
      address,
      socials,
      foundOut,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign in
            </a>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="email"
                name="email"
                type="email"
                required
                className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="you@example.com"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700"
                >
                  First name
                </label>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="John"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-700"
                >
                  Last name
                </label>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                Phone number
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                id="phone"
                name="phone"
                type="tel"
                required
                className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <div className="flex flex-col space-y-2">
                <label className="inline-flex items-center">
                  <input
                    value="Male"
                    name="gender"
                    type="radio"
                    className="form-radio text-blue-600"
                    checked={gender === "Male"}
                    required
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span className="ml-2 placeholder-gray-500 text-gray-900">
                    Male
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    value="Female"
                    name="gender"
                    type="radio"
                    className="form-radio text-blue-600"
                    checked={gender === "Female"}
                    required
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span className="ml-2 placeholder-gray-500 text-gray-900">
                    Female
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    value="Non-Binary"
                    name="gender"
                    type="radio"
                    className="form-radio text-blue-600"
                    checked={gender === "Non-Binary"}
                    required
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span className="ml-2 placeholder-gray-500 text-gray-900">
                    Non-Binary
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    value="Prefer not to say"
                    name="gender"
                    type="radio"
                    className="form-radio text-blue-600"
                    checked={gender === "Prefer not to say"}
                    required
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span className="ml-2 placeholder-gray-500 text-gray-900">
                    Prefer not to say
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label
                htmlFor="Date of Birth"
                className="block text-sm font-medium text-gray-700"
              >
                Date of Birth
              </label>
              <input
                value={birthday}
                name="Date of Birth"
                type="date"
                onChange={(e) => setBirthday(e.target.value)}
                required
                className="mt-1 appearance-none rounded-lg relative block w-35 px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="heightUnit"
                className="block text-sm font-medium text-gray-700"
              >
                Select height unit
              </label>
              <div className="flex space-x-4">
                <label className="inline-flex items-center">
                  <input
                    value="metric"
                    name="heightUnit"
                    type="radio"
                    onChange={(e) => setHeightUnit(e.target.value)}
                    required
                    className="form-radio text-blue-600"
                    checked={heightUnit === "metric"}
                  />
                  <span className="ml-2 text-gray-800">Metric (cm)</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    value="imperial"
                    name="heightUnit"
                    type="radio"
                    onChange={(e) => setHeightUnit(e.target.value)}
                    required
                    className="form-radio text-blue-600"
                    checked={heightUnit === "imperial"}
                  />
                  <span className="ml-2 text-gray-800">Imperial (ft/in)</span>
                </label>
              </div>
            </div>

            {heightUnit === "metric" ? (
              <div>
                <label
                  htmlFor="heightCm"
                  className="block text-sm font-medium text-gray-700"
                >
                  Height (cm)
                </label>
                <input
                  value={heightCm}
                  name="heightCm"
                  type="number"
                  onChange={(e) => setHeightCm(e.target.value)}
                  required
                  className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g 175"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Height
                </label>
                <div className="flex space-x-2">
                  <select
                    value={feet}
                    onChange={(e) => setFeet(e.target.value)}
                    className="block w-1/2 rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                    required
                  >
                    <option value="">Feet</option>
                    {[...Array(8)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} ft
                      </option>
                    ))}
                  </select>
                  <select
                    value={inches}
                    onChange={(e) => setInches(e.target.value)}
                    className="block w-1/2 rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                    required
                  >
                    <option value="">Inches</option>
                    {[...Array(12)].map((_, i) => (
                      <option key={i} value={i}>
                        {i} in
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700"
            >
              Home Address
            </label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              id="address"
              name="address"
              type="address"
              required
              className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="123 Sampaguita Street, Barangay 123"
            />
          </div>

          <div>
            <label
              htmlFor="socials"
              className="block text-sm font-medium text-gray-700"
            >
              Facebook or Instagram Link
            </label>
            <input
              value={socials}
              onChange={(e) => setSocials(e.target.value)}
              id="socials"
              name="socials"
              type="link"
              required
              className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="https://www.facebook.com/john.doe"
            />
          </div>

          <div>
            <label
              htmlFor="foundOut"
              className="block text-sm font-medium text-gray-700"
            >
              How did you find out about us:
              <select
                value={foundOut}
                onChange={(e) => setFoundOut(e.target.value)}
                id="foundOut"
                name="foundOut"
                required
                className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Facebook">Facebook</option>
                <option value="Google">Google</option>
                <option value="Instagram">Instagram</option>
                <option value="Referral">Referral</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Create account
          </button>
        </form>
      </div>
    </div>
  );
}
