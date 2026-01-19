import React from "react";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import moment from "moment";
import "./addevent.css";
import { addEvent } from "../Redux/store";
import { useNavigate } from "react-router-dom";
const validationSchema = Yup.object({
  title: Yup.string().required("Event title is required"),
  startDate: Yup.date()
    .required("Start date is required")
    .nullable()
    .min(new Date(), "Start date cannot be in the past"),
  endDate: Yup.date()
    .required("End date is required")
    .nullable()
    .min(Yup.ref("startDate"), "End date cannot be before start date"),
  description: Yup.string().required("Event description is required"),
  color: Yup.string().required("Pick a color"),
});
const AddEvent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      title: "",
      startDate: "",
      endDate: "",
      description: "",
      color: "#614cafff",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const formattedStartDate = moment(values.startDate).toISOString();
      const formattedEndDate = moment(values.endDate).toISOString();
      dispatch(
        addEvent({
          ...values,
          startDate: formattedStartDate,
          endDate: formattedEndDate,
        })
      );
      resetForm();
      navigate("/event-list");
    },
  });
  return (
    <div className="form-container">
      <h2 className="form-title">Create an Event</h2>
      <form onSubmit={formik.handleSubmit} className="event-form">
        {/* Event Title */}
        <div className="form-group">
          <label htmlFor="title">Event Title</label>
          <input
            id="title"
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
        </div>

        {/* Start Date and Time */}
        <div className="form-group">
          <label htmlFor="startDate">Start Date and Time</label>
          <input
            id="startDate"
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
        </div>

        {/* End Date and Time */}
        <div className="form-group">
          <label htmlFor="endDate">End Date and Time</label>
          <input
            id="endDate"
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
        </div>

        {/* Event Description */}
        <div className="form-group">
          <label htmlFor="description">Event Description</label>
          <textarea
            id="description"
            name="description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
            className="form-input"
          />
          {formik.errors.description && formik.touched.description && (
            <div className="error">{formik.errors.description}</div>
          )}
        </div>

        {/* Event Color */}
        <div className="form-group">
          <label htmlFor="color">Event Color</label>
          <input
            id="color"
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
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          Add Event
        </button>
      </form>
    </div>
  );
};
export default AddEvent;
