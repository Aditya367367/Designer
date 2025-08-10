import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-[#171717] py-12 px-6 md:py-24 md:px-14 overflow-hidden">
     
     <div
  className="absolute bottom-[-200px] left-[-212px] w-[800.09px] h-[401.72px] rounded-full opacity-80 md:hidden"
  style={{
    background:
      "linear-gradient(-345.27deg, #FFFAEF 24.53%, #FCD68B 37.59%, #F9784C 50.72%, #9C356D 62.85%, #171717 76.83%)",
    backdropFilter: "blur(100px)",
  }}
/>

      
      <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:gap-24">
        
        <div className="flex flex-col gap-8 md:hidden">
         
          <div className="flex flex-col gap-2">
            <h2 className="text-white text-2xl font-semibold uppercase">CONTACT</h2>
            <p className="text-[#B3B3B3] text-base">
              Ready to elevate your visual presence? Im here to bring your creative
              visions to life. Feel free to reach out
            </p>
          </div>

         
          <div className="flex justify-between gap-4 text-[#B3B3B3]">
            <div>
              <h3 className="text-sm uppercase mb-1">Location</h3>
              <p>San Francisco, CA</p>
            </div>
            <div>
              <h3 className="text-sm uppercase mb-1">Phone:</h3>
              <p>+331012345678</p>
            </div>
          </div>

          <hr className="my-6 border-[#FEFAEE3D]" />
        </div>

        
        <div className="hidden md:flex md:flex-col md:gap-8 md:w-1/2">
          <div className="flex flex-col gap-2">
            <h2 className="text-white text-4xl font-semibold uppercase">CONTACT</h2>
            <p className="text-[#B3B3B3] text-lg">
              Ready to elevate your visual presence? Im here to bring your creative
              visions to life. Feel free to reach out
            </p>
          </div>
          <div className="flex gap-16 text-[#B3B3B3]">
            <div>
              <h3 className="text-sm uppercase mb-1">Location</h3>
              <p>San Francisco, CA</p>
            </div>
            <div>
              <h3 className="text-sm uppercase mb-1">Phone:</h3>
              <p>+331012345678</p>
            </div>
          </div>
        </div>

        
        <div className="w-full md:w-1/2">
        
          <form className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:gap-4">
              <div className="w-full">
                <label htmlFor="firstName" className="text-[#B3B3B3] text-sm uppercase block mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  className="w-full bg-transparent border rounded-3xl py-2 px-4 text-white text-base focus:outline-none focus:border-[#555555]"
                  style={{ borderColor: "#FEFAEE3D" }}
                  placeholder="Your First Name"
                />
              </div>
              <div className="w-full mt-4 md:mt-0">
                <label htmlFor="lastName" className="text-[#B3B3B3] text-sm uppercase block mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  className="w-full bg-transparent border rounded-3xl py-2 px-4 text-white text-base focus:outline-none focus:border-[#555555]"
                  style={{ borderColor: "#FEFAEE3D" }}
                  placeholder="Your Last Name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="text-[#B3B3B3] text-sm uppercase block mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full bg-transparent border rounded-3xl py-2 px-4 text-white text-base focus:outline-none focus:border-[#555555]"
                style={{ borderColor: "#FEFAEE3D" }}
                placeholder="Your Email Address"
              />
            </div>

            <div>
              <label className="text-[#B3B3B3] text-sm uppercase block mb-2">
                Select Service
              </label>
              <div className="flex flex-col gap-2 md:grid md:grid-cols-2 md:gap-4">
                <label className="flex items-center text-[#B3B3B3] text-base">
                  <input type="radio" name="service" className="mr-2" />
                  Graphic Design
                </label>
                <label className="flex items-center text-[#B3B3B3] text-base">
                  <input type="radio" name="service" className="mr-2" />
                  3D Modeling&Animation
                </label>
                <label className="flex items-center text-[#B3B3B3] text-base">
                  <input type="radio" name="service" className="mr-2" />
                  Video Editing
                </label>
                <label className="flex items-center text-[#F9784C] text-base">
                  <input type="radio" name="service" className="mr-2" />
                  Video Production
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="text-[#B3B3B3] text-sm uppercase block mb-1">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-transparent border rounded-3xl py-2 px-4 text-white text-base focus:outline-none focus:border-[#555555]"
                style={{ borderColor: "#FEFAEE3D" }}
                placeholder="Write your message here"
              ></textarea>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <button
                type="submit"
                className="w-full bg-transparent border rounded-full py-3 text-white text-sm font-medium uppercase md:w-auto md:px-12"
                style={{ borderColor: "#FEFAEE3D" }}
              >
                Submit
              </button>
              <p className="text-[#B3B3B3] text-xs text-center md:text-left md:w-1/2">
                By submitting this form you read and agree to the Terms & Conditions and
                our privacy policy.
              </p>
            </div>
          </form>
        </div>
      </div>

      
      <div className="mt-12 flex flex-col items-center gap-4 md:flex-row md:justify-between md:mt-24">
       
        <div className="flex flex-col items-center gap-4 md:hidden">
            
          <span className="text-white text-sm font-medium uppercase">Erica Jones</span>
          <p className="text-[#B3B3B3] text-xs">
            All rights reserved @ericajonestemplate
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#B3B3B3] text-xs hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="text-[#B3B3B3] text-xs hover:text-white">
              Cookie Policy
            </a>
          </div>
        </div>

     
        <div className="hidden md:flex w-full justify-between items-center text-[#B3B3B3] text-xs">
          <span className="text-white text-sm font-medium uppercase">Erica Jones</span>
          <p>All rights reserved @ericajonestemplate</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
