import { useState } from 'react';
import { useRouter } from 'expo-router';
import { signUp } from '@/src/services/signup/post';
import { SignUpForm } from './SignUpModel';
export const useSignUp = () => {
    const router = useRouter();
    const [form, setForm] = useState<SignUpForm>({
        name: '',
        email: '', password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const handleChange = (field: keyof SignUpForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };
    const handleSubmit = async () => {
        setLoading(true);
        setError(null);
        try {
            await signUp(form);
            router.replace('/signin');
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };
    return {
        form, loading, error, handleChange, handleSubmit
    };
};