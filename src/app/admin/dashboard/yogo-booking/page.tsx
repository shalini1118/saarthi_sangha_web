"use client";
import React from 'react'
import StatsDashboard from './stats'
import RegistrationTable from './registartion-tabel';

const YogaRegistartion = () => {
  return (
    <div>
        <StatsDashboard/>
        <div className="mt-4">

        <RegistrationTable/>
        </div>
      
    </div>
  )
}

export default YogaRegistartion
