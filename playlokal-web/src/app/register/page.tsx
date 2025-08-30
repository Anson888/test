'use client';
import { signIn } from 'next-auth/react';
import { useState, FormEvent } from 'react';

export default function Register() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName,
          lastName,
          phoneNumber,
          gender,
          dateOfBirth,
          address,
          password
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        // Show error to user (e.g., setError(data.error))
        alert(data.error || 'Registration failed');
      } else {
        // Show success, redirect, etc.
        alert('Account created!');
        signIn('credentials', { email, password, redirect: true });
        // Optionally: window.location.href = '/login';
      }
    } catch (err) {
      alert('Network error');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg'>
        <div className='text-center'>
          <h2 className='mt-6 text-3xl font-bold text-gray-900'>
            Create your account
          </h2>
          <p className='mt-2 text-sm text-gray-600'>
            Already have an account?{' '}
            <a
              href='/login'
              className='font-medium text-blue-600 hover:text-blue-500'
            >
              Sign in
            </a>
          </p>
        </div>

        <form className='mx-auto space-y-6' onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor='email'
              className='block text-sm font-medium text-gray-700'
            >
              Email address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              name="email"
              type='email'
              required
              className='mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
              placeholder='you@example.com'
            />
          </div>

          <div>
            <label
              htmlFor='email'
              className='block text-sm font-medium text-gray-700'
            >
              Password
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              id="password"
              name="password"
              type='password'
              required
              className='mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
              placeholder='••••••••'
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label
                htmlFor='firstName'
                className='block text-sm font-medium text-gray-700'
              >
                First name
              </label>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                id="firstName"
                name="firstName"
                type='text'
                required
                className='mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
                placeholder='John'
              />
            </div>
            <div>
              <label
                htmlFor='lastName'
                className='block text-sm font-medium text-gray-700'
              >
                Last name
              </label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                id="lastName"
                name="lastName"
                type='text'
                required
                className='mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
                placeholder='Doe'
              />
            </div>
          </div>

          <div>
            <label
              htmlFor='phone'
              className='block text-sm font-medium text-gray-700'
            >
              Phone number
            </label>
            <input
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              id="phone"
              name="phone"
              type='tel'
              required
              className='mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
              placeholder='+1 (555) 000-0000'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Gender
            </label>
            <div className='flex flex-col space-y-2'>
              <label className='inline-flex items-center'>
                <input
                  value='Male'
                  name="gender"
                  type='radio'
                  className='form-radio text-blue-600'
                  checked={gender === 'Male'}
                  required
                  onChange={(e) => setGender(e.target.value)}
                />
                <span className='ml-2 placeholder-gray-500 text-gray-900'>
                  Male
                </span>
              </label>
              <label className='inline-flex items-center'>
                <input
                  value='Female'
                  name="gender"
                  type='radio'
                  className='form-radio text-blue-600'
                  checked={gender === 'Female'}
                  required
                  onChange={(e) => setGender(e.target.value)}
                />
                <span className='ml-2 placeholder-gray-500 text-gray-900'>
                  Female
                </span>
              </label>
              <label className='inline-flex items-center'>
                <input
                  value='Non-Binary'
                  name="gender"
                  type='radio'
                  className='form-radio text-blue-600'
                  checked={gender === 'Non-Binary'}
                  required
                  onChange={(e) => setGender(e.target.value)}
                />
                <span className='ml-2 placeholder-gray-500 text-gray-900'>
                  Non-Binary
                </span>
              </label>
              <label className='inline-flex items-center'>
                <input
                  value='Prefer not to say'
                  name="gender"
                  type='radio'
                  className='form-radio text-blue-600'
                  checked={gender === 'Prefer not to say'}
                  required
                  onChange={(e) => setGender(e.target.value)}
                />
                <span className='ml-2 placeholder-gray-500 text-gray-900'>
                  Prefer not to say
                </span>
              </label>
            </div>
          </div>

          <div>
            <label
              htmlFor='Date of Birth'
              className='block text-sm font-medium text-gray-700'
            >
              Date of Birth
            </label>
            <input
              value={dateOfBirth}
              name="Date of Birth"
              type='date'
              onChange={(e) => setDateOfBirth(e.target.value)}
              required
              className='mt-1 appearance-none rounded-lg relative block w-35 px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
            />
          </div>
          <div>
            <label
              htmlFor='address'
              className='block text-sm font-medium text-gray-700'
            >
              Home Address
            </label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              id="address"
              name="address"
              type='address'
              required
              className='mt-1 appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
              placeholder='123 Sampaguita Street, Barangay 123'
            />

          </div>



          <button
            type='submit'
            className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
          >
            Create account
          </button>
        </form>
      </div>
    </div>
  );
}
