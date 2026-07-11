// variablessssssssssssssssssssssssssss
var total = 0;//بلشنا بفاتورة0

var products = document.querySelectorAll(".femal,.kide");//روح جبلي كل منتجات النسائية و ولادية و حطا ب متغير

products.forEach(function (item) {//عنا اكتر من منتج وبدنا نمر عليهن منتج منتج

    var btn = item.querySelector("#showPrice");//داخل العنصر ابحث عن زر الاضافة
    var name = item.querySelector("img").alt;//خذ قيمة اسم المنتج الموجودة في الصورة
    var price = item.querySelector("h3").getAttribute("price");//داخل منتج فيه خاصية السعر  روح جيبها 

    btn.onclick = function () {//عندما يضغط المستخدم على الزر

        var table = document.getElementById("cartBody");//اظهر وين رح يطلع بالجدول

        var row = document.createElement("tr");//انشاء صفحة/سطر جديدة

        var td1 = document.createElement("td");//انشاء خلية جديدة و اكتب ضمنها الاسم
        td1.innerHTML = name;

        var td2 = document.createElement("td");//خلية السعر و حط فياا السعر
        td2.innerHTML = price;

        var td3 = document.createElement("td");
        td3.innerHTML = "1";

        row.appendChild(td1);//ادخال الخلايا الثلاث ضمن الجدول
        row.appendChild(td2);
        row.appendChild(td3);

        table.appendChild(row);//اضافة الصف للخدول

        total += parseFloat(price);//هون منشان اجمع كل الاسعار و استخمدمنا منشان التحويب من سلسلة لرقم و نقدر نجمع

        document.getElementById("totalPrice").innerHTML = "$" + total;//عرض الفاتورة
    };

});