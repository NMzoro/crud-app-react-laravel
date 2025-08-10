<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        $products = Product::with('category')->get();
        if($products->isEmpty()){
            return response()->json('Aucun Data');
        }else{
            return response()->json(['products'=>$products]);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $imagePath = null;
        $validators = Validator::make($request->all(),[
         'name'=>'required|string',
         'price'=>'required|numeric',
         'quantity'=>'required|integer',
         'category'=>'required|exists:categories,id',
         'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg',
        ]);
        if($validators->fails()){
            return response()->json(['erreur'=>true,'message'=>$validators->errors()->all()]);
        }
        if($request->hasFile('image')){
            $extension = $request->file('image')->getClientOriginalExtension();
            $fileName = $request->name.'.'.$extension;
            $imagePath = $request->file('image')->storeAs('products', $fileName, 'public');
        }
        try {
            $products = Product::create([
                'name'=>$request->name,
                'price'=>$request->price,
                'quantity'=>$request->quantity,
                'category_id'=>$request->category,
                'image'=>$imagePath,
            ]);
            if($products){
                return response()->json(['message'=>'Products Added'],201);
            }
        } catch (\Exception $e) {
            return response()->json(['message'=>$e]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        //
        return response()->json($product);
    }

    /**
     * Update the specified resource in storage.
     */
public function update(Request $request, Product $product)
{
    $imagePath = $product->image;

    $validators = Validator::make($request->all(), [
        'name' => 'required|string',
        'price' => 'required|numeric',
        'quantity' => 'required|integer',
        'category' => 'required|exists:categories,id',
        'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg',
    ]);

    if ($validators->fails()) {
        return response()->json([
            'erreur' => true,
            'message' => $validators->errors()->all()
        ], 422);
    }

    if ($request->hasFile('image')) {
        $extension = $request->file('image')->getClientOriginalExtension();
        $fileName = $request->name . '.' . $extension;
        $imagePath = $request->file('image')->storeAs('products', $fileName, 'public');
    }

    try {
        $product->update([
            'name' => $request->name,
            'price' => $request->price,
            'quantity' => $request->quantity,
            'category_id' => $request->category,
            'image' => $imagePath,
        ]);

        return response()->json(['message' => 'Product updated successfully'], 200);

    } catch (\Exception $e) {
        return response()->json(['message' => $e->getMessage()], 500);
    }
}


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        //
        if($product){
            $product->delete();
            return response()->json(['message'=>'Product deleted successfully']);
        }
    }
}
