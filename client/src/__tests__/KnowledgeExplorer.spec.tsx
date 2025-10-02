import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import KnowledgeExplorer from '../pages/KnowledgeExplorer';

vi.mock('react-force-graph-2d', () => ({
  ForceGraph2D: () => <div data-testid="force-graph" />
}));

const renderWithClient = (ui: React.ReactNode) => {
  const client = new QueryClient();
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

describe('Knowledge Explorer workflows', () => {
  it('renders faceted search and filters results by region and type', async () => {
    renderWithClient(<KnowledgeExplorer />);

    const regionFilter = await screen.findByLabelText(/region/i);
    await screen.findByRole('option', { name: 'Europe' });
    const typeFilter = await screen.findByLabelText(/format/i);
    await screen.findByRole('option', { name: /data visualization/i });
    await userEvent.selectOptions(regionFilter, 'Europe');
    await userEvent.selectOptions(typeFilter, 'data-visualization');

    const results = await screen.findAllByRole('article');
    expect(results[0]).toHaveTextContent(/Europe/);
  });

  it('allows composing custom collections', async () => {
    renderWithClient(<KnowledgeExplorer />);

    const addButtons = await screen.findAllByRole('button', { name: /add to collection/i });
    await userEvent.click(addButtons[0]);

    const collectionPanel = screen.getByRole('complementary', { name: /collection builder/i });
    const items = within(collectionPanel).getAllByRole('listitem');
    expect(items.length).toBeGreaterThan(0);
  });

  it('displays relationship graphs for selected objects', async () => {
    renderWithClient(<KnowledgeExplorer />);

    const resultCards = await screen.findAllByRole('article');
    await userEvent.click(within(resultCards[0]).getByRole('button', { name: /view relationships/i }));

    expect(screen.getByText(/citations/i)).toBeInTheDocument();
  });

  it('exports aggregated reports in chosen format', async () => {
    renderWithClient(<KnowledgeExplorer />);

    const exportButton = await screen.findByRole('button', { name: /export collection/i });
    await userEvent.click(exportButton);

    expect(await screen.findByText(/report generated/i)).toBeInTheDocument();
  });
});
