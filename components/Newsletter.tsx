import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'next-i18next';

interface NewsletterFormData {
  email: string;
}

const Newsletter = () => {
  const { t } = useTranslation('common');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>();

  const onSubmit = (data: NewsletterFormData) => {
    // Simulate subscription (frontend only as per requirements)
    console.log('Newsletter subscription:', data);
    setIsSubmitted(true);
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div
          data-testid="newsletter-success"
          className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg"
        >
          <p className="text-lg font-medium">{t('newsletter_success')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto text-center" data-testid="newsletter-form">
      <h3 className="text-2xl font-bold mb-2">{t('newsletter_title')}</h3>
      <p className="text-gray-400 mb-6">{t('newsletter_description')}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-grow">
          <input
            type="email"
            data-testid="newsletter-email"
            placeholder={t('newsletter_email_placeholder')}
            {...register('email', {
              required: true,
              pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            })}
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-smooth"
          />
          {errors.email && (
            <p data-testid="newsletter-error" className="text-red-400 text-sm mt-2 text-left">
              {t('newsletter_error')}
            </p>
          )}
        </div>
        <button
          type="submit"
          data-testid="newsletter-submit"
          className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-smooth whitespace-nowrap"
        >
          {t('newsletter_subscribe')}
        </button>
      </form>
    </div>
  );
};

export default Newsletter;
