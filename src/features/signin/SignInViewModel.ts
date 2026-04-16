import { useState } from 'react';
import { useRouter } from 'expo-router';
import { signIn } from '@/src/services/signin/post';
import { SignInForm } from './SignInModel';
export const useSignIn = () => {
    const router = useRouter();
    const [form, setForm] = useState<SignInForm>({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const handleChange = (field: keyof SignInForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };
    const handleSubmit = async () => {
        setLoading(true);
        setError(null);
        try {
            await signIn(form);
            router.replace('/(drawer)/(tabs)');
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