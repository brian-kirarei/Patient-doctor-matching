-- Create hospitals table
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS hospitals (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT,
  country TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  phone TEXT,
  website TEXT,
  services TEXT[]
);

CREATE TABLE IF NOT EXISTS doctors (
  id UUID PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  title TEXT,
  specialties TEXT[],
  conditions TEXT[],
  primary_hospital_id UUID REFERENCES hospitals(id),
  email TEXT,
  phone TEXT,
  profile_url TEXT,
  verified BOOLEAN DEFAULT false,
  bio TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS patients (
  id UUID PRIMARY KEY,
  name TEXT,
  email TEXT,
  phone TEXT,
  conditions TEXT[]
);

CREATE TABLE IF NOT EXISTS requests (
  id UUID PRIMARY KEY,
  patient_id UUID REFERENCES patients(id),
  doctor_id UUID REFERENCES doctors(id),
  hospital_id UUID REFERENCES hospitals(id),
  requested_datetime TIMESTAMP,
  status TEXT DEFAULT 'requested',
  notes TEXT,
  created_at TIMESTAMP DEFAULT now()
);
