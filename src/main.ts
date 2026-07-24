import './style.css'
import Chart from 'chart.js/auto';
import get_data from './read_excel';

function get_unique_values(data:any,column:string)
{
  let names_set=new Set<string>();
  for(let i=0;i<data.length;i++)
  {
    names_set.add(data[i][column]);
  }
  return [...names_set];
}
//Round number to specific places
function round(num:number,places:number)
{
  num*=Math.pow(10,places);
  num=Math.round(num);
  return num/Math.pow(10,places);
}

//Get average values for a category column based on a value column.
function get_average_values(data:any,category_column:string,value_column:string)
{
  let sorted_data=[...data];
  sorted_data.sort((a:any,b:any) => a[category_column].localeCompare(b[category_column]));

  let count=0;
  let sum=0;
  let target_value=sorted_data[0][category_column];
  let averages:number[]=[];

  //Loop through filtered_weather_data to find the count and heat index sum for each month.
  for(let i=0;i<sorted_data.length;i++)
  {
    //Once we are done with a month, calculate the average heat index for that month.
    if(sorted_data[i][category_column]!=target_value)
    {
      target_value=sorted_data[i][category_column];
      averages.push(round(sum/count,2));
      sum=0;
      count=0;
    }
    sum+=sorted_data[i][value_column];
    count+=1;
  }
  averages.push(round(sum/count,2));
  return averages;
}
async function main()
{
  match_data=await get_data("World_Cup_2026_Matches_Stable.xlsx","Sheet1");
  console.log(match_data);
  let results_canvas=document.getElementById("results_canvas") as HTMLCanvasElement;

  let round_names:string[]=get_unique_values(match_data,"round");
  let round_averages:number[]=get_average_values(match_data,"round","Attendance");
  console.log(round_names);
  console.log(round_averages);

  let chart=new Chart(
    results_canvas,
    {
      type: 'bar',
      data: {
        labels:round_names,
        datasets: [
          {
            label: 'Average Attendance',
            data: round_averages
          }
        ]
      },
      options:{
        scales: 
        {
          /*
          y: {
            min: 0,
            max: 160
          }
          */
        },
      },
    }
  );
}

let match_data=[];
main()