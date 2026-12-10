'use client';
import { Login } from '@/components/Login';
import { Modal } from '@/components/Modal';
import React from 'react';

export default function LoginModal() {
	return (
		<Modal>
			<Login />
		</Modal>
	);
}
