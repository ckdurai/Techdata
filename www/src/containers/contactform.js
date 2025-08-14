import { ArrowRight } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const EnquiryForm = (brand_id) => {
  //alert(brand_id.brand_id.brand);
  const router = useRouter();
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: "" });
  const { adpage } = router.query;
  const { ad } = router.query;
  const { cm } = router.query;


  return (
    <Formik
      initialValues={{description:"", name: "", email: "", mobile: ""}}
      validationSchema={Yup.object({
        name: Yup.string()
        .trim()
        .matches(/^[A-Za-z\s]+$/, 'Name must contain only letters and spaces')
        .min(2, 'Name must be at least 2 characters')
        .required('Name is required'),        
        email: Yup.string().email("Invalid email address").required("Email is required"),
        mobile: Yup.string()
          .matches(/^[6-9]\d{9}$/, "Please enter a valid mobile number starting with 6-9")
          .required("Mobile number is required"),
        description: Yup.string().required("Query is required")
      })}
      onSubmit={async (values, { setSubmitting, resetForm }) => {
        try {

          const formData = {
            ...values,  // Add dynamic values from form fields
            adpage_id: ad ?? "",  // Add static value (adpage_id)
            campaign: cm ?? "",    // Add static value (campaign)
            adpage: adpage ?? "",  // Add static value (adpage)
           
          };
          // Send the form data to the API
          const response = await axios.post("https://api-v3.cadd.ws/api/franchiseglobalcontactdata", formData);

          // On successful submission, display the response message
          setSubmitStatus({ success: true, message: response.data.message || "Form submitted successfully!" });

          // Reset the form after successful submission
          resetForm();
        } catch (error) {
          // On error, display the error message
          setSubmitStatus({ success: false, message: error.response?.data?.message || "Something went wrong!" });
        } finally {
          setSubmitting(false); // Stop the submitting indicator
        }
      }}
    >
      {({ isSubmitting, values, setFieldValue }) => (
        <Form className="mx-auto">
          {submitStatus.message ? (
            <div className={`p-4 rounded-lg text-center ${submitStatus.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
              {submitStatus.message}
            </div>
          ) : (<>
         
          <div>
            <Field type="text" name="name" placeholder="Enter Your Name" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none" />
            <ErrorMessage name="name" component="div" className="text-red-500" />
          </div>

          <div className="mt-2">
            <Field type="text" name="mobile" placeholder="Enter Mobile Number" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none" />
            <ErrorMessage name="mobile" component="div" className="text-red-500" />
          </div>

          <div className="mt-2">
            <Field type="email" name="email" placeholder="Your Email ID" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none" />
            <ErrorMessage name="email" component="div" className="text-red-500" />
          </div>

          <div className="mt-2">
              <Field
                as="textarea"
                name="description"
                placeholder="Message"
                rows="4"
                className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none"
              />
            <ErrorMessage name="description" component="div" className="text-red-500" />
          </div>
          
          <button type="submit" disabled={isSubmitting} className="bg-pink-600 text-white px-4 py-2 rounded mt-2 px-5 uppercase flex gap-2 mt-5 cursor-pointer hover:bg-violet-700">
            Apply Now <ArrowRight />
          </button>
          </> )}
        </Form>
      )}
    </Formik>
  );
};

export default EnquiryForm;
