import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import moment from 'moment';
import './eventlist.css';
import { editEvent, removeEvent } from '../Redux/store';

const EventList = () => {
  const events = useSelector((state) => state.events);
  const dispatch = useDispatch();
  const [editIndex, setEditIndex] = useState(null);

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    startDate: Yup.date()
      .required('Start date is required')
      .nullable()
      .min(new Date(), 'Start date cannot be in the past'),
    endDate: Yup.date()
      .required('End date is required')
      .nullable()
      .min(Yup.ref('startDate'), 'End date cannot be before start date'),
    description: Yup.string().required('Description is required'),
    color: Yup.string().required('Color is required'),
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      startDate: '',
      endDate: '',
      description: '',
      color: '#5f7207ff',
    },
    validationSchema,
    onSubmit: (values) => {
      const formattedStartDate = moment(values.startDate).toISOString();
      const formattedEndDate = moment(values.endDate).toISOString();

      dispatch(
        editEvent({
          index: editIndex,
          updatedEvent: {
            ...values,
            startDate: formattedStartDate,
            endDate: formattedEndDate,
          },
        })
      );
      setEditIndex(null);
    },
    enableReinitialize: true,
  });

  const handleEdit = (event, index) => {
    setEditIndex(index);
    formik.setValues({
      ...event,
      startDate: event.startDate || '',
      endDate: event.endDate || '',
    });
  };

  const handleDelete = (index) => {
    dispatch(removeEvent(index));
    if (editIndex === index) setEditIndex(null);
  };

  return (
    <div className="event-list">
      <h2 className="list-title">Event List</h2>
      {events.length === 0 ? (
        <p>No events added yet!</p>
      ) : (
        <>
          {events.map((event, index) => (
            <li
              key={index}
              className="event-item"
              style={{ borderLeft: `10px solid ${event.color}` }}
            >
              {editIndex === index ? (
                <form onSubmit={formik.handleSubmit} className="edit-form">
                  <input
                    name="title"
                    type="text"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.title}
                    className="form-input"
                  />
                  {formik.errors.title && formik.touched.title && (
                    <div className="error">{formik.errors.title}</div>
                  )}

                  <input
                    name="startDate"
                    type="datetime-local"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.startDate}
                    className="form-input"
                  />
                  {formik.errors.startDate && formik.touched.startDate && (
                    <div className="error">{formik.errors.startDate}</div>
                  )}

                  <input
                    name="endDate"
                    type="datetime-local"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.endDate}
                    className="form-input"
                  />
                  {formik.errors.endDate && formik.touched.endDate && (
                    <div className="error">{formik.errors.endDate}</div>
                  )}

                  <textarea
                    name="description"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.description}
                    className="form-input"
                  />
                  {formik.errors.description && formik.touched.description && (
                    <div className="error">{formik.errors.description}</div>
                  )}

                  <input
                    name="color"
                    type="color"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.color}
                    className="color-picker"
                  />
                  {formik.errors.color && formik.touched.color && (
                    <div className="error">{formik.errors.color}</div>
                  )}

                  <button type="submit" className="save-btn">
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditIndex(null)}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <h3>{event.title}</h3>
                  <p>
                    <strong>Start:</strong>{' '}
                    {event.startDate
                      ? moment(event.startDate).format('MMM DD, YYYY h:mm A')
                      : 'N/A'}
                  </p>
                  <p>
                    <strong>End:</strong>{' '}
                    {event.endDate
                      ? moment(event.endDate).format('MMM DD, YYYY h:mm A')
                      : 'N/A'}
                  </p>
                  <p>{event.description}</p>
                  <div className="btn-group">
                    <button
                      onClick={() => handleEdit(event, index)}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </>
      )}
    </div>
  );
};

export default EventList;
