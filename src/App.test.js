import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { contactForm, profile, projects, experience } from './data/portfolio';

test('renders the hero with name and resume download', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/reliable/i);
  expect(screen.getAllByText(profile.fullName).length).toBeGreaterThan(0);
  const resumeLinks = screen.getAllByRole('link', { name: /resume/i });
  expect(resumeLinks[0]).toHaveAttribute('download', profile.resumeFileName);
});

test('renders every job and project from the data file', () => {
  render(<App />);
  const timeline = within(document.getElementById('experience'));
  experience.forEach((job) => expect(timeline.getByText(job.role)).toBeInTheDocument());
  projects.forEach((p) => expect(screen.getByRole('heading', { name: p.name })).toBeInTheDocument());
});

test('opens a project case study in a dialog', async () => {
  render(<App />);
  expect(screen.getByRole('img', { name: `${projects[1].name} system overview` })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: `Read the ${projects[1].name} case study` }));
  const dialog = await screen.findByRole('dialog');
  expect(within(dialog).getByRole('heading', { name: projects[1].name })).toBeInTheDocument();
  expect(within(dialog).getByText(projects[1].details[0])).toBeInTheDocument();
});

test('opens the featured case study from its showcase card', async () => {
  render(<App />);
  const featured = projects.find((p) => p.featured);
  expect(screen.getByRole('img', { name: /system architecture/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: `Read the ${featured.name} case study` }));
  const dialog = await screen.findByRole('dialog');
  expect(within(dialog).getByRole('heading', { name: featured.name })).toBeInTheDocument();
  expect(within(dialog).getByText(featured.details[0])).toBeInTheDocument();
});

describe('contact form', () => {
  const realFetch = global.fetch;

  beforeEach(() => {
    contactForm.web3formsKey = 'test-key';
  });

  afterEach(() => {
    contactForm.web3formsKey = '';
    global.fetch = realFetch;
  });

  const fillAndSubmit = () => {
    fireEvent.change(screen.getByLabelText('Name', { selector: 'input, textarea' }), { target: { value: 'Priya Sharma' } });
    fireEvent.change(screen.getByLabelText('Email', { selector: 'input, textarea' }), { target: { value: 'priya@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject', { selector: 'input, textarea' }), { target: { value: 'Job opportunity' } });
    fireEvent.change(screen.getByLabelText('Message', { selector: 'input, textarea' }), { target: { value: 'Hi Dileep, let us talk.' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  };

  test('sends the message through Web3Forms and shows a confirmation', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    render(<App />);
    fillAndSubmit();

    expect(await screen.findByText('Message sent!')).toBeInTheDocument();
    expect(screen.getByText(/Thanks, Priya/)).toBeInTheDocument();

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe('https://api.web3forms.com/submit');
    const body = JSON.parse(options.body);
    expect(body).toMatchObject({
      access_key: 'test-key',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      message: 'Hi Dileep, let us talk.',
    });
    expect(body.subject).toContain('Job opportunity');
  });

  test('shows an error with a direct email link when sending fails', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 400, json: async () => ({ success: false, message: 'Invalid key' }) });
    render(<App />);
    fillAndSubmit();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/couldn’t be sent \(Invalid key\)/);
    expect(within(alert).getByRole('link', { name: profile.email })).toHaveAttribute('href', `mailto:${profile.email}`);
  });

  test('does not send when the spam honeypot is ticked', async () => {
    global.fetch = jest.fn();
    const { container } = render(<App />);
    fireEvent.click(container.querySelector('input[name="botcheck"]'));
    fillAndSubmit();

    expect(await screen.findByText('Message sent!')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
