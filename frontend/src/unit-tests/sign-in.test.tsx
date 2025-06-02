import { render, fireEvent, waitFor } from '@testing-library/react';
import SignIn from '../pages/sign-in'; 


// AuthContext mock
const mockAuth = {
  login: jest.fn(() => true),
  user: null as {type: string} | null,
};

jest.mock('../context/AuthContext', () => ({
    useAuth: () => mockAuth,
  }));

// Router mock
const mockRouter = {
  push: jest.fn(),
};

jest.mock('next/router', () => ({
  useRouter: () => mockRouter,
}));

describe(SignIn, () => {

    // Clear mocks before each test 
    beforeEach(() => {
        jest.clearAllMocks();
        mockAuth.user = null;
    });


    // User interactions
    // Check that the form state is updated upon user input and login
    it('Form state gets updated upon user input and submits', () => {
        const {getByPlaceholderText, getByRole } = render(<SignIn />);
        const email = getByPlaceholderText('Email') as HTMLInputElement;
        const password = getByPlaceholderText('Password') as HTMLInputElement;
        const login = getByRole('button', { name: 'Login' });
      
        fireEvent.change(email, { target: { name: 'email', value: 'dave@email.com' } });
        fireEvent.change(password, { target: { name: 'password', value: 'DaveDave12@' } });
        fireEvent.click(login);
      
        expect(email.value).toEqual('dave@email.com');
        expect(password.value).toEqual('DaveDave12@');
        expect(mockAuth.login).toHaveBeenCalledWith('dave@email.com', 'DaveDave12@');
      });

    
    // Error handling / conditional behaviours
    // Check that display errors do not show at the start
    it('Display errors are not rendered initially', () => {
      const {queryByText} = render(<SignIn />);
        expect(queryByText("Please enter a valid email address")).toBeNull();
        expect(queryByText("Password must contain at least 8 characters")).toBeNull();
        expect(queryByText("Invalid username or password")).toBeNull();
    });


    // Hook behaviours
    // Check useEffect() Hook to redirect users. First mock user to click form details and submit
    it('Redirects lecturers to /lecturer after login', async () => {
      mockAuth.user = { type: 'lecturer' };
      
      
      mockAuth.login = jest.fn().mockReturnValue(true);
      const {getByPlaceholderText, getByRole} = render(<SignIn />);
      const login = getByRole('button', { name: 'Login' });

      fireEvent.change(getByPlaceholderText("Email"), { target: { value: "dave@email.com" } });
      fireEvent.change(getByPlaceholderText("Password"), { target: { value: "DaveDave12@" } });
      fireEvent.click(login);

      await waitFor(() => {
        expect(mockRouter.push).toHaveBeenCalledWith('lecturers');
      }, { timeout: 3000});
    });
});