function Reviews() {

const reviews=[
{
name:"Rahul",
text:"Best Biryani in Pachrukhi ⭐⭐⭐⭐⭐"
},
{
name:"Priya",
text:"Very Hygienic & Fresh Food ⭐⭐⭐⭐⭐"
},
{
name:"Aman",
text:"Fast Service and Good Taste ⭐⭐⭐⭐⭐"
}
]

return(

<section className="py-16 bg-white">

<h2 className="text-center text-4xl font-bold text-red-600">
Customer Reviews
</h2>

<div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mt-10 px-6">

{reviews.map((item,index)=>(

<div key={index} className="shadow-lg rounded-xl p-6">

<h3 className="text-xl font-bold">{item.name}</h3>

<p className="mt-4">{item.text}</p>

</div>

))}

</div>

</section>

)

}

export default Reviews;