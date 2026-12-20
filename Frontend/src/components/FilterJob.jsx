import { Label } from "@/components/ui/label"

const FilterJob = () => {
  const filterData = [
    {
      filterType: "Location",
      array: ["Mumbai", "Pune", "Delhi", "Bangalore", "Chennai", "Kolkata"]
    },
    {
      filterType: "Industry",
      array: ["Web Development", "Software Engineering", "Fullstack Developer", "Frontend Developer", "Backend Developer", "Data Science"]
    },
    {
      filterType: "Salary",
      array: ["20-50k", "50-80k", "80k-100k", "100k-150k", "150k-200k", "200k+"]
    },
  ]
  return (
    <div>
      <h1>Filter Jobs</h1>
      <hr className="w-full mt-3" />
      {
        filterData.map((item, index) => (
          <div key={index}>
            <h1 className="text-lg font-bold">{item.filterType}</h1>
            {
              item.array.map((items, index) => {
                return (
                  <div className="flex gap-3 items-center my-2" key={index}>
                    <input
                      type="radio"
                      name={item.filterType}
                      value={items}
                      id={`${item.filterType}-${items}`}
                    />
                    <Label
                      className="font-semibold"
                      htmlFor={`${item.filterType}-${items}`}
                    >
                      {items}
                    </Label>
                  </div>
                )
              })
            }
          </div>
        ))
      }
    </div>
  )
}

export default FilterJob
