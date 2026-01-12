let hadiths = 
[
    {
        'hadith' :"من كان يؤمن بالله واليوم الآخر فليقل خيراً أو ليصمت، ومن كان يؤمن بالله واليوم الآخر فليكرم جاره، ومن كان يؤمن بالله واليوم الآخر فليكرم ضيفه.",
        'reference' :"( رواه البخاري ومسلم )"
    },
    {
        'hadith' : "قال رسول الله ﷺ:اتقوا النار ولو بشق تمرة، فمن لم يجد فبكلمة طيبة",
        'reference' : " (متفق عليه)"
    },
    {
        'hadith' : "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.",
        'reference' : "( رواه البخاري ومسلم )"
    },
    {
        'hadith' :"الكلمة الطيبة صدقة.",
        'reference' :"( رواه الترمذي )"
    },
    {
        'hadith' : "الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء.",
        'reference' : "( رواه الترمذي وأبو داوود)"
    },
    {
        'hadith' : "إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى.",
        'reference' : "( رواه البخاري ومسلم )"
    },
    {
        'hadith' : "من حسن إسلام المرء تركه ما لا يعنيه.",
        'reference' : "( رواه الترمذي )"
    },
    {
        'hadith': "المسلم من سلم المسلمون من لسانه ويده.",
        'reference': "( رواه البخاري ومسلم )"
    },
    {
        'hadith' : "لا تدخلوا الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابوا، أولا أدلكم على شيء إذا فعلتموه تحاببتم؟ أفشوا السلام بينكم.",
        'reference' :  "( رواه مسلم )"
    },
    {
        'hadith' : "لا تدخلوا الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابوا، أولا أدلكم على شيء إذا فعلتموه تحاببتم؟ أفشوا السلام بينكم.",
        'reference' :  "( رواه مسلم )"
    },
]
let counterElement = document.getElementById('counter');

let counter = 0;
let currentHadithIndex = -1;
function randomhadiths()
{
    let random = Math.floor(Math.random()*hadiths.length)
    console.log(random);

    document.getElementById("hadith").innerHTML = hadiths[random].hadith;
    document.getElementById("reference").innerHTML = hadiths[random].reference;

    counter++;
    counterElement.textContent = counter;
}
