'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchData } from "@/services/api";

const page = () => {

  const {isPending , error , data , refetch , isFetching} = useQuery({
    queryKey:['repoData'],
    queryFn: fetchData ,
    // staleTime:60000,
  })

  if (isPending) return (
    <div>
      Loading ... Data ...
    </div>
  )

  if (error) return (
    <>
      'An error occued' + {error.message}
    </>
  )

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.description}</p>
      <strong>👀 {data.subscribers_count}</strong>{' '}
      <strong>✨ {data.stargazers_count}</strong>{' '}
      <strong>🍴 {data.forks_count}</strong>
      <br />
      <button onClick={()=>refetch()}  className="p-4 bg-orange-500 text-white" >
        {isFetching ? 'Fetching ...' : 'refresh'}
      </button>
    </div>
  );
}

export default page;