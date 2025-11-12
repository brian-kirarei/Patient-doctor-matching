import { useRouter } from 'next/router'
import useSWR from 'swr'
import SearchBar from '../components/SearchBar'
import DoctorCard from '../components/DoctorCard'
import MapPlaceholder from '../components/MapPlaceholder'

const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Search(){
  const router = useRouter()
  const { q = '', city = '' } = router.query
  const url = `/api/proxy/search?q=${encodeURIComponent(q)}&city=${encodeURIComponent(city)}`
  const { data, error } = useSWR(url, fetcher)

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <SearchBar onSearch={(p)=>router.push({ pathname: '/search', query: p })} />
        <div className="mt-4 space-y-4">
          {error && <div className="text-red-500">Failed to load</div>}
          {!data && <div>Loading...</div>}
          {data?.results?.map(d => <DoctorCard key={d.id} doctor={d} />)}
        </div>
      </div>
      <div className="col-span-1">
        <MapPlaceholder />
      </div>
    </div>
  )
}
