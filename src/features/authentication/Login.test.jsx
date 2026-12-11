import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import Login from '@/features/authentication/Login';
import { store } from '@/redux/store';

// Login reads [setQuote, setImage] from its layout through useOutletContext.
function renderLogin() {
    return render(
        <Provider store={store}>
            <MemoryRouter initialEntries={['/login']}>
                <Routes>
                    <Route element={<Outlet context={[vi.fn(), vi.fn()]} />}>
                        <Route path="/login" element={<Login />} />
                    </Route>
                </Routes>
            </MemoryRouter>
        </Provider>,
    );
}

describe('Login', () => {
    it('shows the heading', () => {
        renderLogin();

        expect(screen.getByRole('heading', { name: 'Start Working Out Today!' })).toBeInTheDocument();
    });

    it('labels the email and password fields', () => {
        renderLogin();

        expect(screen.getByLabelText('Email')).toBeInTheDocument();
        expect(screen.getByLabelText('Password')).toBeInTheDocument();
    });
});
