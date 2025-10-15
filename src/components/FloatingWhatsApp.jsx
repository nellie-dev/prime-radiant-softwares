export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 left-4 flex items-center gap-3 z-50">
      {/* WhatsApp button */}
      <a 
        href="https://wa.me/254713512700?text=Hello!%20I%20want%20to%20know%20more%20about%20your%20Instagram%20software" 
        target="_blank" 
        rel="noopener noreferrer"
        className="relative bg-green-500 hover:bg-green-600 text-white p-5 rounded-full flex items-center justify-center transition transform hover:scale-110 neon-glow"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 relative z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 .5C5.648.5.5 5.648.5 12c0 2.084.542 4.108 1.567 5.896L.5 23.5l5.758-1.567A11.447 11.447 0 0012 23.5c6.352 0 11.5-5.148 11.5-11.5S18.352.5 12 .5zm0 20.833c-1.77 0-3.5-.458-5.025-1.325l-.358-.208-3.417.933.917-3.333-.233-.375A9.541 9.541 0 012.417 12C2.417 6.667 6.667 2.417 12 2.417c5.334 0 9.583 4.25 9.583 9.583 0 5.333-4.249 9.583-9.583 9.583zm5.208-7.417c-.283-.142-1.667-.833-1.917-.917-.25-.084-.434-.125-.617.125-.183.25-.708.917-.875 1.1-.167.184-.325.2-.608.067-.283-.142-1.192-.442-2.271-1.409-.84-.75-1.408-1.675-1.575-1.958-.167-.283-.018-.442.125-.584.129-.128.283-.333.425-.5.142-.167.189-.292.283-.484.094-.191.047-.358-.024-.5-.071-.142-.617-1.483-.85-2.033-.224-.542-.45-.467-.617-.475-.159-.008-.342-.01-.525-.01s-.483.067-.733.342c-.25.275-.958.933-.958 2.275s.983 2.642 1.117 2.833c.133.192 1.941 2.966 4.708 4.159.658.283 1.171.45 1.567.575.658.21 1.258.181 1.733.108.529-.079 1.667-.683 1.9-1.342.233-.658.233-1.225.163-1.342-.071-.117-.258-.183-.541-.325z"/>
        </svg>
        {/* Ping effect */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
      </a>

      {/* Bubble text */}
      <div className="bg-white text-gray-900 px-3 py-2 rounded-full shadow-lg text-sm font-medium animate-bounce mt-3">
        Message us 👋
      </div>
    </div>
  );
}




