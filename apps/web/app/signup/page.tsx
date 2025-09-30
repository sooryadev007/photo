"use client"
import React from 'react'
import { Sign } from '../component/sign';

const signup = () => {
  return (
    <div>{Sign({ type: 'signup' })}</div>
  )
}

export default signup