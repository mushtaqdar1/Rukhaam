import React from "react";
import { Navbar } from "../components/navbar.component";
import { Typewriter } from "react-simple-typewriter";
const InputField = ({
  label,
  type = "text",
  placeholder,
  name,
  fullWidth = false,
  children,
}) => (
  <div className={fullWidth ? "col-span-1 sm:col-span-2" : ""}>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-foreground/80 mb-1 text-left"
    >
      {label}
    </label>
    {type === "select" || type === "radio" ? (
      children
    ) : (
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        className="w-full bg-card/50 border border-border/60 rounded-md px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300"
      />
    )}
  </div>
);

export const Register = () => {
  return (
    <section className="bg-background" id="register">
      {/* Top Banner */}
      <div className="h-48 bg-blue-200 dark:bg-blue-900/40 w-full"></div>

      {/* Form Container */}
      <div className="container -mt-32">
        <div className="max-w-4xl mx-auto bg-card border border-border rounded-xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-extrabold text-foreground tracking-tighter">
              <Typewriter
                words={["REGISTER YOURSELF"]}
                loop={false}
                cursor
                cursorStyle="|"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={500}
              />
            </h1>
          </div>

          <form action="#" method="POST">
            <div className="space-y-8">
              {/* --- Applicant Details Section --- */}
              <div>
                <h2 className="text-xl font-bold text-left text-foreground mb-6">
                  Applicant Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <InputField
                    label="First Name"
                    name="firstName"
                    placeholder="Enter first name"
                  />
                  <InputField
                    label="Last Name"
                    name="lastName"
                    placeholder="Enter last name"
                  />
                  <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                  />
                  <InputField
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="Enter phone number"
                  />
                  <InputField
                    label="WhatsApp Number"
                    name="whatsapp"
                    type="tel"
                    placeholder="Enter whatsApp number"
                  />

                  <InputField label="Programmes applied for" name="programme">
                    <select
                      id="programme"
                      name="programme"
                      className="w-full bg-card/50 border border-border/60 rounded-md px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300"
                    >
                      <option>B.Tech in Artificial Intelligence</option>
                      <option>B.Tech in Computer Science</option>
                      <option>B.Tech in Mechanical Engineering</option>
                    </select>
                  </InputField>

                  <InputField label="Gender" name="gender">
                    <div className="flex items-center gap-6 mt-2">
                      <label className="flex items-center text-sm text-foreground/80">
                        <input type="radio" name="gender" className="mr-2" />
                        Male
                      </label>
                      <label className="flex items-center text-sm text-foreground/80">
                        <input type="radio" name="gender" className="mr-2" />
                        Female
                      </label>
                    </div>
                  </InputField>

                  <InputField
                    label="Name of the Father / Guardian"
                    name="fatherName"
                    placeholder="Enter name of the father / guardian"
                  />
                  <InputField
                    label="Name of the Mother"
                    name="motherName"
                    placeholder="Enter name of the mother"
                  />
                </div>
              </div>

              {/* --- Address Section --- */}
              <div>
                <h2 className="text-xl font-bold text-left text-foreground mb-6">
                  Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <InputField
                    label="Street Address"
                    name="streetAddress"
                    placeholder="Enter street address"
                    fullWidth
                  />
                  <InputField
                    label="Address Line 2"
                    name="addressLine2"
                    placeholder="Enter address line 2"
                    fullWidth
                  />
                  <InputField
                    label="City"
                    name="city"
                    placeholder="Enter city"
                  />
                  <InputField
                    label="State / Province / Region"
                    name="state"
                    placeholder="Enter state / province / region"
                  />
                  <InputField
                    label="ZIP / Postal Code"
                    name="zipCode"
                    placeholder="Enter ZIP / Postal code"
                  />
                  <InputField
                    label="Country"
                    name="country"
                    placeholder="Enter country"
                  />
                </div>
              </div>
            </div>

            {/* --- Submit Button --- */}
            <div className="mt-12 text-center">
              <button
                type="submit"
                className="cosmic-button px-10 py-3 text-lg"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
