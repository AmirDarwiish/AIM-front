/** Published names; historical slugs and asset filenames remain stable. */
export function renameProjectText(text:string|undefined){
 return text?.replace(/شقة AP/g,'شقة سكنية بمدينة السادات').replace(/AP Apartment/g,'Residential Apartment in Sadat City').replace(/(?:مبنى M السكني|مبنى M|عمارة M)/g,'قطعة ٥٤ منطقة الأكثر تميزًا مدينة السادات').replace(/M Residential Building|M Building/g,'Plot 54, Most Distinguished Area, Sadat City');
}
