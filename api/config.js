export default function handler(req,res){
  res.status(200).json({publishableKey:process.env.SIGN_SPEAK_PUBLISHABLE_KEY||''});
}
