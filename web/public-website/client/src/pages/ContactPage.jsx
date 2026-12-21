import { useState } from 'react';
import { Button, Input, Modal } from '@shared';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) nextErrors.email = 'Please enter your email.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your Phone No.';
    if (!form.message.trim()) nextErrors.message = 'Please enter your enquiry.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900">Contact Trade Desk</h1>
      <p className="mt-2 text-sm text-slate-600">
        Have a question about HVAC spare parts, trade pricing, or dispatch from
        Guildford, NSW 2161? Send us an enquiry below.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <Input
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Liam Smith"
          error={errors.name}
          required
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com.au"
            error={errors.email}
            required
          />
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={ handleChange }
            error={errors.phone}
            placeholder="04XX XXX XXX"
            required
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Enquiry <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Part number, brand, or quantity needed..."
            className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.message
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="primary">
            Send Enquiry
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setForm(INITIAL_FORM);
              setErrors({});
            }}
          >
            Clear
          </Button>
        </div>
      </form>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Enquiry Received"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Edit Details
            </Button>
            <Button variant="primary" onClick={handleConfirm}>
              Done
            </Button>
          </>
        }
      >
        <p className="text-slate-700">
          Thanks, <span className="font-semibold text-slate-900">{form.name}</span>.
          Our Guildford trade team has noted your enquiry (demo — no backend API
          connected yet).
        </p>
        <div className="mt-4 space-y-1 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
          <p>
            <span className="font-medium text-slate-800">Email:</span> {form.email}
          </p>
          {form.phone && (
            <p>
              <span className="font-medium text-slate-800">Phone:</span> {form.phone}
            </p>
          )}
          <p>
            <span className="font-medium text-slate-800">Message:</span> {form.message}
          </p>
        </div>
      </Modal>
    </div>
  );
}
