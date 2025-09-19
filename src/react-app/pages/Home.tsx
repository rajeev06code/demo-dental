import { useState, useEffect } from 'react';
import { 
  Smile, 
  Shield, 
  Heart, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Award,
  Users,
  Sparkles,
  CheckCircle
} from 'lucide-react';
import Header from '@/react-app/components/Header';
import AppointmentModal from '@/react-app/components/AppointmentModal';
import LoginModal from '@/react-app/components/LoginModal';
import { TestimonialType } from '@/shared/types';

export default function Home() {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [testimonials, setTestimonials] = useState<TestimonialType[]>([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/api/testimonials');
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      }
    } catch (error) {
      console.error('Failed to fetch testimonials:', error);
    }
  };

  const openAppointmentModal = (service?: string) => {
    setPreselectedService(service || '');
    setIsAppointmentModalOpen(true);
  };

  const services = [
    {
      icon: <Sparkles className="w-8 h-8 text-blue-600" />,
      title: 'Teeth Cleaning',
      description: 'Professional cleaning to maintain optimal oral health and prevent gum disease.',
      image: 'https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/teeth-cleaning.jpg'
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: 'Root Canal',
      description: 'Advanced endodontic treatment to save infected teeth with minimal discomfort.',
      image: 'https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/root-canal.jpg'
    },
    {
      icon: <Smile className="w-8 h-8 text-blue-600" />,
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with veneers, crowns, and teeth whitening treatments.',
      image: 'https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/cosmetic-dentistry.jpg'
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
      title: 'Dental Implants',
      description: 'Permanent tooth replacement solution that looks and feels like natural teeth.',
      image: 'https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/dental-implants.jpg'
    },
    {
      icon: <Heart className="w-8 h-8 text-blue-600" />,
      title: 'Pediatric Dentistry',
      description: 'Gentle dental care for children in a fun and comfortable environment.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: <Star className="w-8 h-8 text-blue-600" />,
      title: 'Braces & Orthodontics',
      description: 'Straighten teeth and correct bite issues with modern orthodontic solutions.',
      image: 'https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/braces-orthodontics.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onBookAppointment={() => openAppointmentModal()} 
        onPatientPortal={() => setIsLoginModalOpen(true)}
      />

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Your Perfect
                <span className="text-blue-600 block">Smile Awaits</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience gentle, professional dental care with cutting-edge technology. 
                We're committed to making your dental visits comfortable and stress-free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => openAppointmentModal()}
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Book Your Appointment
                </button>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 hover:text-white transition-all"
                >
                  Our Services
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/dental-clinic-hero.jpg"
                alt="Modern dental clinic interior"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">98% Success Rate</p>
                    <p className="text-sm text-gray-600">Happy patients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Dental Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive dental care using the latest technology and techniques for optimal oral health.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <button
                    onClick={() => openAppointmentModal(service.title)}
                    className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Book Consultation →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Meet Dr. Sarah Smith
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 years of experience in family and cosmetic dentistry, 
                Dr. Smith is committed to providing exceptional dental care in a comfortable, 
                welcoming environment.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">DDS from Harvard School of Dental Medicine</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Member of American Dental Association</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Certified in Advanced Cosmetic Dentistry</span>
                </div>
              </div>
              <button
                onClick={() => openAppointmentModal()}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Schedule Consultation
              </button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80"
                alt="Dr. Sarah Smith"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Dental Practice</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take a look at our modern facilities, advanced technology, and the welcoming environment we've created for our patients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/gallery-reception.jpg"
                alt="Modern reception area"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Welcoming Reception</h3>
                  <p className="text-sm text-gray-200">Comfortable waiting area</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/gallery-technology.jpg"
                alt="Advanced dental technology"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Advanced Technology</h3>
                  <p className="text-sm text-gray-200">State-of-the-art equipment</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/gallery-surgery.jpg"
                alt="Surgical suite"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Surgical Suite</h3>
                  <p className="text-sm text-gray-200">Sterile operating environment</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/gallery-smile.jpg"
                alt="Beautiful smile results"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Beautiful Results</h3>
                  <p className="text-sm text-gray-200">Transformative outcomes</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/gallery-team.jpg"
                alt="Our dental team"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Professional Team</h3>
                  <p className="text-sm text-gray-200">Experienced dental professionals</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="https://mocha-cdn.com/019960c5-8bbd-75ee-97ca-800d85c5c26a/gallery-consultation.jpg"
                alt="Patient consultation"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Personal Consultation</h3>
                  <p className="text-sm text-gray-200">One-on-one patient care</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => openAppointmentModal()}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Schedule Your Visit
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">
              Hear from our satisfied patients about their experience at BrightSmile Dental.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6">"{testimonial.review_text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.patient_name}</p>
                  {testimonial.service_type && (
                    <p className="text-sm text-gray-600">{testimonial.service_type}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
              <p className="text-xl text-gray-300 mb-8">
                Ready to schedule your appointment? Get in touch with us today.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 p-3 rounded-full">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-300">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 p-3 rounded-full">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-300">info@brightsmile-dental.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 p-3 rounded-full">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-300">123 Dental Street<br />Healthcare City, HC 12345</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 p-3 rounded-full">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Hours</p>
                    <p className="text-gray-300">
                      Mon-Fri: 8:00 AM - 6:00 PM<br />
                      Sat: 9:00 AM - 3:00 PM<br />
                      Sun: Emergency Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Schedule Your Visit</h3>
              <p className="text-gray-300 mb-6">
                Click below to book your appointment online, or call us directly.
              </p>
              <button
                onClick={() => openAppointmentModal()}
                className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book Appointment Online
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2024 BrightSmile Dental. All rights reserved.
            </div>
            <div className="text-gray-400">
              Professional dental care with a gentle touch.
            </div>
          </div>
        </div>
      </footer>

      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        preselectedService={preselectedService}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}
