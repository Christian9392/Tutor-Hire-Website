import Index from "@/pages/index";
import { render } from '@testing-library/react';


// Not much to test since the index page mostly has basic code
describe(Index, () => {

    it('Renders the homepage ', () => {
        const {getByRole} = render(<Index />);
        expect(getByRole('main')).toBeInTheDocument();
    });
    
    it('Displays Title', () => {
        const {getByText} = render(<Index />);
        expect(getByText("Welcome to TeachTeam")).toBeInTheDocument();
    });
});

