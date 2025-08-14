import { ArrowRight } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";


const EnquiryForm = (brand_id) => {
  // console.log("Test : ",brand_id.state);
  //console.log("Test : ",brand_id.brand_id);
  //alert(brand_id.brand_id.brand);
  const router = useRouter();
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: "" });
  const { adpage } = router.query;
  const { ad } = router.query;
  const { cm } = router.query;

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await axios.get("https://api-publicsite.caddcentre.com/api/FranchiseState");
        setStates(response.data.state.map((state) => ({
          value: state.id,
          label: state.name
        })));
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };
    fetchStates();
  }, []);

  const fetchDistricts = async (stateId) => {
    try {
      const response = await axios.post("https://api-publicsite.caddcentre.com/api/district/", {
        state_id: stateId,
        others: 1
      });

      response.data.data &&
        setDistricts(response.data.data.map((district) => ({
          value: district.id,
          label: district.name
        })));

    } catch (error) {
      console.error("Error fetching districts:", error);
    }
  };

 const getValidationSchema = () => {
  const isBrandRequired = brand_id?.brand_id === 0;
  const isStateRequired = !brand_id?.state || brand_id?.state === 0 || brand_id?.state === "";
  const isCityRequired = !brand_id?.city || brand_id?.city === 0 || brand_id?.city === "";

  return Yup.object({
    brand: isBrandRequired ? Yup.string().required("Brand is required") : Yup.string(),
    name: Yup.string()
      .trim()
      .matches(/^[A-Za-z\s]+$/, 'Name must contain only letters and spaces')
      .min(2, 'Name must be at least 2 characters')
      .required('Name is required'),
    email: Yup.string().email("Invalid email address").required("Email is required"),
    mobile: Yup.string()
      .matches(/^[6-9]\d{9}$/, "Please enter a valid mobile number")
      .required("Mobile number is required"),
    state: isStateRequired ? Yup.string().required("State is required") : Yup.string(),
    district: isCityRequired ? Yup.string().required("District is required") : Yup.string(),
    // district: Yup.string().required("District is required"),
    investment: Yup.string().required("Investment range is required"),
  });
};
  return (
    <Formik
      initialValues={{brand:"", name: "", email: "", mobile: "", state: "", district: "", investment: "" }}
      validationSchema={getValidationSchema()}
      onSubmit={async (values, { setSubmitting, resetForm }) => {
        try {

          const formData = {
            ...values,  // Add dynamic values from form fields
            adpage_id: ad ?? "",  // Add static value (adpage_id)
            campaign: cm ?? "",    // Add static value (campaign)
            adpage: adpage ?? "",  // Add static value (adpage)
            ...(brand_id?.brand_id !== 0 && !values.brand && { brand: brand_id.brand_id }),
            ...(brand_id?.state !== 0 && !values.state && { state: brand_id.state }),
            ...(brand_id?.city !== 0 && !values.district && { district: brand_id.city })
          };
          // Send the form data to the API
          const response = await axios.post("https://api-v3.cadd.ws/api/franchiseglobaldata", formData);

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
        <>
        { submitStatus.message ? (
          <div className={`p-4 rounded-lg text-center ${submitStatus.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {submitStatus.message}
          </div>
        ) : (<>
         
          { brand_id.brand_id == 0 ? ( 
          <>
           <h3 className="text-pink-500 text-xl font-semibold">Start Your Franchise Journey Today!</h3>
              <hr className="text-gray-400 mt-3"/>
              <p className="text-md mt-3 md:w-[85%] text-gray-800">Ready to take the leap? Fill out the enquiry form and start your journey with Franchise Global today!</p>
          </>): (<>
                <h3 className="text-pink-500 text-xl font-semibold">Apply Now</h3>
                <hr className="text-gray-400 mt-3"/>
                <p className="text-md mt-3 md:w-[85%] text-gray-800">Ready to take the leap? Fill out the enquiry form and start your journey with Franchise Global today!</p>
                </>
              )}
              
        <Form className="mx-auto">
          
          {
            brand_id.brand_id == 0 && ( 
              <>
              <div className="mt-2">
                <Field as="select" name="brand" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none text-gray-900">
                  <option value="" label="Please choose brand" />
                    <option key='2' value="2">CADD Centre</option> 
                    <option key='1' value="1">Dreamzone</option> 
                    <option key='4' value="4">Livewire</option> 
                </Field>
                <ErrorMessage name="brand" component="div" className="text-red-500" />
              </div>
              </>
            )}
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
          { (brand_id.state == 0 || brand_id.state == undefined) && ( <>
          <div className="mt-2">
            <Field as="select" name="state" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none text-gray-900"
              onChange={(e) => {
                const selectedState = e.target.value;
                setFieldValue("state", selectedState);
                setDistricts([]);
                fetchDistricts(selectedState);
              }}
            >
              <option value="" label="Select a State" />
              {states.map((state) => (
                <option key={state.value} value={state.value}>
                  {state.label}
                </option> 
              ))}
            </Field>
            <ErrorMessage name="state" component="div" className="text-red-500" />
          </div>

          <div className="mt-2">
            <Field as="select" name="district" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none text-gray-900">
              <option value="" label="Select a District" />
              {districts.length !== 0 && districts.map((district) => (
                <option key={district.value} value={district.value}>
                  {district.label}
                </option> 
              ))}
            </Field>
            <ErrorMessage name="district" component="div" className="text-red-500" />
          </div>
          </>)}
          <div className="mt-2">
            <Field as="select" name="investment" className="border border-gray-300 p-2 px-5 rounded-sm w-full mt-3 bg-gray-100 text-sm placeholder-gray-900 focus:outline-none text-gray-900">
              <option value="" label="Ready to Invest in Success" />
              <option value="25 to 30 Lakhs">25 to 30 Lakhs</option> 
              <option value="30 to 35 Lakhs">30 to 35 Lakhs</option> 
            </Field>
            <ErrorMessage name="investment" component="div" className="text-red-500" />
          </div>
          
          <button type="submit" disabled={isSubmitting} className="bg-pink-600 text-white px-4 py-2 rounded mt-2 px-5 uppercase flex gap-2 mt-5 cursor-pointer hover:bg-violet-700">
            Apply Now <ArrowRight />
          </button>
          
        </Form>
        </> )}
        </>
      )}

    </Formik>
    
    
  );
};

export default EnquiryForm;
