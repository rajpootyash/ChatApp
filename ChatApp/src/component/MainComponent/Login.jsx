import { User, Mail, Lock, ArrowRight, Smartphone, Wifi, MessageCircle, Star } from 'lucide-react';
import { useState } from "react"


const  LogIn=()=>{
    const [login,LoginData]=useState({
        email:'',
        password:''
    });

    const HandleData=(e)=>{
        const{name,value}=e.target
LoginData((prev)=>({
    ...pre,[name]:value
    }))


    }
const isLoading=true;

const handleLogin=()=>{

}
  const [activeTab, setActiveTab] = useState('login');

  return (<>

    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 font-sans p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">
        
        {/* Left Side - Auth Form (White Theme) */}
        <div className="w-full md:w-1/2 flex flex-col bg-white relative p-8 md:p-12 justify-between">
          
          {/* Header */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-black p-2 rounded-full">
              <MessageCircle size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-serif font-bold tracking-widest text-black uppercase">Vibe.</h1>
          </div>

          {/* Main Form Section */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-10">
              <h2 className="text-4xl font-serif font-bold text-black mb-2">
                {activeTab === 'login' ? 'Welcome Back' : 'Join Us'}
              </h2>
              <p className="text-gray-500">
                {activeTab === 'login' ? 'Enter your details to access your account.' : 'Create an account to start your journey.'}
              </p>
            </div>

            {/* Custom Tab Switcher */}
            <div className="flex items-center bg-gray-100 rounded-full p-1 mb-8 w-fit">
              <button
                onClick={() => setActiveTab('login')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === 'login' ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:text-black'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === 'signup' ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:text-black'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Inputs */}
            <div className="space-y-5">
              {activeTab === 'signup' && (
                <div className="group relative">
                  <User className="absolute left-0 top-3 text-gray-400 group-focus-within:text-black transition-colors" size={20} />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-gray-300 focus:border-black focus:outline-none transition-colors placeholder-gray-400 text-black"
                  />
                </div>
              )}

              <div className="group relative">
                <Mail className="absolute left-0 top-3 text-gray-400 group-focus-within:text-black transition-colors" size={20} />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-gray-300 focus:border-black focus:outline-none transition-colors placeholder-gray-400 text-black"
                />
              </div>

              <div className="group relative">
                <Lock className="absolute left-0 top-3 text-gray-400 group-focus-within:text-black transition-colors" size={20} />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-gray-300 focus:border-black focus:outline-none transition-colors placeholder-gray-400 text-black"
                />
              </div>
            </div>

            {/* Action Button */}
            <button className="mt-10 w-full bg-black text-white font-medium py-4 rounded-lg shadow-lg hover:bg-gray-900 transform active:scale-[0.98] transition-all flex items-center justify-center group">
              <span>{activeTab === 'login' ? 'LOG IN' : 'CREATE ACCOUNT'}</span>
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>

             <div className="text-center mt-6">
              <a href="#" className="text-sm text-gray-400 hover:text-black underline decoration-gray-300 underline-offset-4">Forgot your password?</a>
            </div>
          </div>

          <div className="text-xs text-gray-400 mt-4">
            &copy; 2024 Vibe Inc. All rights reserved.
          </div>
        </div>

        {/* Right Side - Graphic (Black Theme) */}
        <div className="hidden md:flex md:w-1/2 bg-black relative flex-col items-center justify-center p-12 text-center overflow-hidden text-white">
          
          {/* Abstract Background Shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gray-900 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-800 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

          <div className="z-10 relative">
            <h2 className="text-3xl font-serif font-light mb-8 tracking-wider">Seamless Connection.</h2>
            
            {/* Stylized Phone */}
            <div className="relative mx-auto mb-12">
               {/* Connection Rings */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-gray-700 rounded-full animate-[spin_10s_linear_infinite]"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-gray-600 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

              <div className="w-40 h-80 bg-gray-900 rounded-[2.5rem] border-4 border-gray-800 shadow-2xl relative flex items-center justify-center overflow-hidden mx-auto backdrop-blur-sm bg-opacity-50">
                {/* Notch */}
                <div className="absolute top-0 w-24 h-6 bg-black rounded-b-xl z-20"></div>
                
                {/* Screen Content */}
                <div className="flex flex-col items-center justify-center space-y-4 w-full px-4 opacity-80">
                   <MessageCircle size={40} className="text-white" />
                   <div className="w-full space-y-2">
                     <div className="h-2 w-2/3 bg-gray-700 rounded animate-pulse"></div>
                     <div className="h-2 w-full bg-gray-800 rounded"></div>
                     <div className="h-2 w-5/6 bg-gray-800 rounded"></div>
                   </div>
                   <div className="mt-8 flex space-x-2">
                      <div className="w-2 h-2 rounded-full bg-white animate-bounce"></div>
                      <div className="w-2 h-2 rounded-full bg-white animate-bounce delay-100"></div>
                      <div className="w-2 h-2 rounded-full bg-white animate-bounce delay-200"></div>
                   </div>
                </div>
              </div>
            </div>

            <p className="text-gray-400 font-light max-w-xs mx-auto leading-relaxed">
              Experience the new standard of communication. Simple. Fast. Secure.
            </p>
            
            <div className="mt-8 flex justify-center space-x-2">
              <Star size={16} className="text-white fill-white" />
              <Star size={16} className="text-white fill-white" />
              <Star size={16} className="text-white fill-white" />
              <Star size={16} className="text-white fill-white" />
              <Star size={16} className="text-white fill-white" />
            </div>
            <p className="text-xs text-gray-500 mt-2 tracking-widest uppercase">Trusted by Millions</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default LogIn