"use client";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card"; 
import Link from "next/link";
import { SPECIALTIES } from "@/lib/specialities";
import { searchDoctors } from "@/actions/doctors-search";

const SpecialitiesPage = () => {
  const [query, setQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await searchDoctors({ name: query, specialty: selectedSpecialty });
    setDoctors(res.doctors || []);
    setSearched(true);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up">
          Find Your Doctor
        </h1>

        {/* Search Bar + Filter */}
        <form 
          onSubmit={handleSearch} 
          className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-12 animate-fade-in-up"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search doctor by name..."
            className="w-full md:flex-1 px-4 py-3 rounded-xl border border-emerald-900/30 bg-emerald-950/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="px-4 py-3 rounded-xl border border-emerald-900/30 bg-emerald-950/40 text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="">All Specialties</option>
            {SPECIALTIES.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
          </select>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-600 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Search Results */}
      {searched && (
        <div className="mb-12 max-w-4xl mx-auto">
          {doctors.length === 0 ? (
            <p className="text-center text-gray-400">No available doctors</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {doctors.map((doc) => (
                <Link key={doc.id} href={`/doctors/profile/${doc.id}`}>
                  <Card className="hover:border-emerald-700/40 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-emerald-900/50 cursor-pointer border-emerald-900/20">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <h3 className="font-semibold text-white">{doc.name}</h3>
                      <p className="text-emerald-400">{doc.specialty}</p>
                      <p className="text-gray-400 text-sm mt-2">
                        ⭐ {doc.averageRating} ({doc.totalRatings} reviews)
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Specialties Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {SPECIALTIES.map((specialty, index) => (
          <Link key={specialty.name} href={`/doctors/${specialty.name}`}>
            <Card 
              className="hover:border-emerald-700/40 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-emerald-900/50 cursor-pointer border-emerald-900/20 h-full group animate-fade-in-up"
              style={{ animationDelay: `${400 + index * 100}ms` }}
            >
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <div className="w-16 h-16 rounded-full bg-emerald-900/20 flex items-center justify-center mb-4 group-hover:bg-emerald-800/30 transition-all duration-300 group-hover:scale-110 transform">
                  <div className="text-emerald-400 text-2xl">
                    {specialty.icon}
                  </div>
                </div>
                <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {specialty.name}
                </h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SpecialitiesPage;
