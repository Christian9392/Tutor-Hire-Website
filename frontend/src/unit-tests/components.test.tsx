import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Section from "@/components/Section";
import { render } from '@testing-library/react';

// Tests all the files under the "components" folder

// Footer component
describe(Footer, () => {

    // Component should render copyright comment 
    it("Renders footer copyright comment ", () => {
        const { getByText } = render(<Footer />);
        expect(getByText('© 2025 TeachTeam. All rights reserved.')).toBeInTheDocument();
    });

    // Component should render an image icon
    it('Renders hat image', () => {
        const { getByTestId } = render(<Footer />);
        const logoIcon = getByTestId('cap-icon');
        expect(logoIcon).toBeInTheDocument();
      });
});


// Header component
describe(Header, () => {
    
    // Component should render the title of the project
    it("Renders name of project", () => {
        const { getByText } = render(<Header />);
        expect(getByText('TeachTeam')).toBeInTheDocument();
    });
});


// Section component
describe(Section, () => {

    // Page should render a title based on the given title props
    it("Renders title props correctly", () => {
        const { getByText } = render(<Section title="This is a title"><div>Children content</div></Section>);
        expect(getByText('This is a title')).toBeInTheDocument();
    });

    // Page should render a title based on the given children props
    it("Renders children props correctly", () => {
        const { getByText } = render(<Section title="This is a title"><div>Children content</div></Section>);
        expect(getByText('Children content')).toBeInTheDocument();
    });
});


// Mock user authentication for Navigation component

const mockAuth = {
    user: null as {type: string} | null,
  };
jest.mock('../context/AuthContext', () => ({useAuth: () => mockAuth }));

// Navigation component
describe(Navigation, () => {

    // Page should render only the links as a logged out user
    it('Renders Home, Signup and Signin if user is not logged in', () => {

        // mock an empty user
        mockAuth.user = null;

        const { getByText, queryByText } =  render(<Navigation />);
        
        // Should render the following
        expect(getByText('Home')).toBeInTheDocument();
        expect(getByText('Sign in')).toBeInTheDocument();
        expect(getByText('Sign up')).toBeInTheDocument();

        // Should not render
        expect(queryByText('Tutors')).not.toBeInTheDocument();
    });


    // Page should render only the links as a logged in TUTOR user
    it('Renders Logout and Tutor if user is logged in as tutor', () => {

        // mock a user of type tutor
        mockAuth.user = {type: "tutor"};
  
        const { getByText, queryByText } =  render(<Navigation />);
          
        // Should render the following
        expect(getByText('Tutors')).toBeInTheDocument();
        expect(getByText('Sign out')).toBeInTheDocument();

        // Should not render
        expect(queryByText('Sign in')).not.toBeInTheDocument();
    });
})

