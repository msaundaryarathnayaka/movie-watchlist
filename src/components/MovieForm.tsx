import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { GENRES, WATCH_STATUSES } from '../types/movie';
import { getErrorMessage } from '../utils/getErrorMessage';
import {
  FIRST_FILM_YEAR,
  MAX_YEAR,
  SYNOPSIS_MAX,
  validateMovie,
  type MovieFormValues,
} from '../utils/validation';
import Button from './Button';
import ErrorMessage from './ErrorMessage';
import FormField from './FormField';

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type TouchedFields = Partial<Record<keyof MovieFormValues, boolean>>;

const ALL_TOUCHED: TouchedFields = {
  title: true,
  director: true,
  year: true,
  genre: true,
  rating: true,
  status: true,
  synopsis: true,
};

interface MovieFormProps {
  initialValues: MovieFormValues;
  submitLabel: string;
  submittingLabel: string;
  onSubmit: (values: MovieFormValues) => Promise<void>;
  onCancel: () => void;
}

function MovieForm({
  initialValues,
  submitLabel,
  submittingLabel,
  onSubmit,
  onCancel,
}: MovieFormProps) {
  const [values, setValues] = useState<MovieFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateMovie(values);
  const isValid = Object.keys(errors).length === 0;

  // Only show an error after the user has left the field (or tried to submit)
  const visibleError = (field: keyof MovieFormValues) =>
    touched[field] ? errors[field] : undefined;

  const handleChange = (event: ChangeEvent<FieldElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleBlur = (event: FocusEvent<FieldElement>) => {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(ALL_TOUCHED);
    if (!isValid) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(values);
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form card" noValidate onSubmit={handleSubmit}>
      {submitError && <ErrorMessage title="Could not save movie" message={submitError} />}

      <FormField id="title" label="Title" required error={visibleError('title')}>
        {(field) => (
          <input
            {...field}
            name="title"
            type="text"
            className="input"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}
      </FormField>

      <FormField id="director" label="Director" required error={visibleError('director')}>
        {(field) => (
          <input
            {...field}
            name="director"
            type="text"
            className="input"
            value={values.director}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}
      </FormField>

      <div className="form-row">
        <FormField
          id="year"
          label="Release year"
          required
          hint={`${FIRST_FILM_YEAR}–${MAX_YEAR}`}
          error={visibleError('year')}
        >
          {(field) => (
            <input
              {...field}
              name="year"
              type="number"
              inputMode="numeric"
              className="input"
              value={values.year}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </FormField>

        <FormField
          id="rating"
          label="My rating"
          required
          hint="Whole number from 1 to 10"
          error={visibleError('rating')}
        >
          {(field) => (
            <input
              {...field}
              name="rating"
              type="number"
              inputMode="numeric"
              min={1}
              max={10}
              className="input"
              value={values.rating}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </FormField>
      </div>

      <div className="form-row">
        <FormField id="genre" label="Genre" required error={visibleError('genre')}>
          {(field) => (
            <select
              {...field}
              name="genre"
              className="input"
              value={values.genre}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select a genre</option>
              {GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          )}
        </FormField>

        <FormField id="status" label="Status" required error={visibleError('status')}>
          {(field) => (
            <select
              {...field}
              name="status"
              className="input"
              value={values.status}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {WATCH_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>

      <FormField
        id="synopsis"
        label="Synopsis"
        required
        hint={`${values.synopsis.trim().length}/${SYNOPSIS_MAX} characters`}
        error={visibleError('synopsis')}
      >
        {(field) => (
          <textarea
            {...field}
            name="synopsis"
            className="input"
            value={values.synopsis}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}
      </FormField>

      <div className="btn-group">
        <Button
          type="submit"
          disabled={!isValid}
          isLoading={isSubmitting}
          loadingText={submittingLabel}
        >
          {submitLabel}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default MovieForm;