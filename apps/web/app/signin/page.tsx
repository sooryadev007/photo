"use client"
import React from 'react'
import {Sign} from '../component/sign';
const signin = () => {
  return (
    <div>{Sign({ type: 'signin' })}</div>
  )
}

export default signin