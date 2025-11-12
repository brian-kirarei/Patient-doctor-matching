export default function DoctorCard({ doctor }){
  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="flex items-center gap-4">
        <img src={doctor.profile_url || '/placeholder.png'} className="w-16 h-16 rounded-full" />
        <div>
          <div className="font-semibold">Dr {doctor.first_name} {doctor.last_name} {doctor.verified ? '✅' : ''}</div>
          <div className="text-sm text-gray-600">{(doctor.specialties || []).join(', ')}</div>
          <div className="text-sm text-gray-500">{doctor.hospital_name || ''} • {doctor.hospital_city || ''}</div>
        </div>
      </div>
    </div>
  )
}
