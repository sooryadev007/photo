"use client"
import React, { useRef } from 'react';
import axios from '@repo/http-client';

type SignProps = {
    type: "signin" | "signup";
};

export const Sign = (Props: SignProps) => {
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const signSubmit= (e: React.FormEvent) => {
        e.preventDefault();
        const email = emailRef.current?.value || '';
        const password = passwordRef.current?.value || '';
        axios.post(`v1/${Props.type}`, { email, password });
    };

    return (
        <div>
            {Props.type === 'signin' ? 
            <form onSubmit={signSubmit}>
                <div>Email</div>
                <input type="text" placeholder="Email" ref={emailRef} />
                <div>Password</div>
                <input type="password" placeholder="Password" ref={passwordRef} />
                <button type="submit">Submit</button>
            </form>
            : 
            <form onSubmit={signSubmit}>
                <div>Email</div>
                <input type="text" placeholder="Email" ref={emailRef} />
                <div>Password</div>
                <input type="password" placeholder="Password" ref={passwordRef} />
                <button type="submit">Submit</button>
            </form>
            }
        </div>
    )
}