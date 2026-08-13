const enterButton = document.querySelector(".enter-btn");
const messageSection = document.querySelector(".message-section");

if (enterButton && messageSection) {
    enterButton.addEventListener("click", function () {
        messageSection.style.display = "block";
    });
}
function showComfort(type) {

    const messageBox = document.getElementById("comfort-message");
    const anotherChoice = document.getElementById("another-choice");
    const buttons = document.querySelectorAll(".comfort-btn");

    const messages = {
        quiet: `
            You don't have to do anything right now.<br>
            You don't have to explain yourself or pretend you're okay.<br>
            Just stay here for a little while.<br>
            Let the world be loud somewhere else. 🌙
        `,

        someone: `
            You don't always have to know what to say.<br>
            Sometimes you just need someone beside you, and that's enough.<br>
            Go to the people who make you feel safe.<br>
            You are allowed to need people. 🫂
        `,

        "bad-day": `
            Some days are simply bad days.<br>
            You don't have to turn every painful day into a lesson.<br>
            Get through this one first.<br>
            Tomorrow can worry about itself. 🌧️
        `,

        breathe: `
            Slow down.<br>
            Take a breath. Then another.<br>
            Whatever is waiting for you can wait a little longer.<br>
            You don't have to carry tomorrow tonight. 🌿
        `,

        distract: `
            Okay, enough being dramatic.<br>
            Your current assignment is to think about literally anything else.<br>
            Look at the stars. Find something stupid on the internet. Eat something.<br>
            And absolutely do <strong>not</strong> overthink at 3 a.m.<br>
            I know you're going to anyway. 😑✨
        `,

        "loved-ones": `
            Your mother is always with you.<br>
            I don't have to say this—I know it hurts. It always does.<br>
            But your mother and Miss Aabha both love you.<br>
            You are so loved in this cruel kind of world. ❤️
            i also, deeply love you if that counts.
        `
    };

    buttons.forEach(button => {
        button.classList.add("fade-away");
    });

    setTimeout(() => {
    messageBox.innerHTML = messages[type];
    messageBox.classList.add("show");
    anotherChoice.classList.add("show");

    messageBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}, 500);
}
function resetComfort() {

    const messageBox = document.getElementById("comfort-message");
    const buttons = document.querySelectorAll(".comfort-btn");

    messageBox.classList.remove("show");
    anotherChoice.classList.remove("show");

    setTimeout(() => {
        messageBox.innerHTML = "";
        
        buttons.forEach(button => {
            button.classList.remove("fade-away");
        });
    }, 400);
}
function openLetter() {

    const rolledLetter = document.querySelector(".rolled-letter");
    const letterPaper = document.getElementById("letterPaper");
    const openHint = document.querySelector(".open-hint");
    const rollBack = document.querySelector(".roll-back");

    rolledLetter.classList.add("opening");

    setTimeout(() => {
        rolledLetter.style.display = "none";
        openHint.style.display = "none";

        letterPaper.classList.add("open");
        rollBack.classList.add("show");
    }, 900);
}


function closeLetter() {

    const rolledLetter = document.querySelector(".rolled-letter");
    const letterPaper = document.getElementById("letterPaper");
    const openHint = document.querySelector(".open-hint");
    const rollBack = document.querySelector(".roll-back");

    letterPaper.classList.remove("open");
    rollBack.classList.remove("show");

    setTimeout(() => {
        rolledLetter.style.display = "block";
        openHint.style.display = "block";

        rolledLetter.classList.remove("opening");
    }, 700);
}
function openGoodbyeMessage() {

    const popup = document.querySelector(".goodbye-popup");
    const message = document.getElementById("goodbyeMessage");
    const backButton = document.querySelector(".goodbye-back");

    popup.style.display = "none";
    message.style.display = "block";
    backButton.style.display = "block";
}
function openPoem(number) {

    const poemView = document.getElementById("poemView");
    const poemTitle = document.getElementById("poemTitle");
    const poemText = document.getElementById("poemText");

    if (number === 1) {

        poemTitle.innerHTML = "I Can't Love You Out Loud";

        poemText.innerHTML = `
            <p>
                Not having enough time to love someone out loud.
            </p>

            <p>
                I don't have enough time to love you out loud.<br>
                I can't.
            </p>

            <p>
                Walking side by side,<br>
                saying something, giggling over something stupid,<br>
                and letting everyone know that yeah, we are together.<br>
                I can't.
            </p>

            <p>
                Making grocery lists together,<br>
                putting each other's favourite item,<br>
                making food together,<br>
                sharing a wardrobe,<br>
                and giving ourselves the way back to us.
            </p>

            <p>
                I can't.
            </p>

            <p>
                Running under the same umbrella on rainy days,<br>
                dancing together to a classic song.
            </p>

            <p>
                We can't.
            </p>

            <p>
                I hate it.
            </p>
        `;
    }
        if (number === 2) {
            document.querySelector(".poem-view").style.background = "#101827";

        poemTitle.innerHTML = "My Fear Is Silence";

        poemText.innerHTML = `
            <p>
                I have fears.<br>
                A lot of them.
            </p>

            <p>
                What if I die<br>
                without writing enough poetries about you?
            </p>

            <p>
                What if there are still metaphors<br>
                left untouched,<br>
                your name still hiding<br>
                between the pages of my mouth?
            </p>

            <p>
                What if my notebooks remain half-empty,<br>
                with all the ways I loved you<br>
                waiting to be translated into words?
            </p>

            <p>
                What if the thousands of 'I love you's<br>
                that my lips couldn't voice out<br>
                remain silent in my lines too?
            </p>

            <p>
                What if death arrives<br>
                before I can tell the world<br>
                how your eyes lit the darkness around me,<br>
                how your voice softened<br>
                the knots in my chest?
            </p>

            <p>
                What if I leave<br>
                with verses still trapped in my chest,<br>
                unwritten letters stitched into my ribs,<br>
                love poems buried beneath my tongue?
            </p>

            <p>
                I have fears.
            </p>

            <p>
                Not of death itself,<br>
                but of silence.
            </p>

            <p>
                Of leaving this world<br>
                before I have exhausted every language,<br>
                every ink-stained night,<br>
                trying to explain<br>
                what loving you felt like.
            </p>

            <p>
                Because how cruel would it be<br>
                for all this love,<br>
                for all these words<br>
                that so desperately wanted to be heard by you,<br>
                seen by you,<br>
                to remain behind?
            </p>

            <p>
                So if tomorrow comes,<br>
                let me wake once more.
            </p>

            <p>
                Not for forever.
            </p>

            <p>
                Just long enough<br>
                to write another poem about you.
            </p>

            <p>
                <strong>Just one more.</strong>
            </p>
        `;
    }
        if (number === 3) {

        document.querySelector(".poem-view").style.background = "#18231f";

        poemTitle.innerHTML = "You Were Never My Habit";

        poemText.innerHTML = `
            <p>
                If you think I will forget you
                <br>
                Then you should know that your absence is the first thing
                that I feel every morning
                <br>
                And being in your arms is the last thought
                that I have every night
            </p>

            <p>
                If you think I can ever walk away from you
                <br>
                Then I must tell you,
                You were never my habit, obsession or liking,
                you are my Solace and I can't let it go
            </p>

            <p>
                If you believe I will give up on you
                <br>
                Then you don't know about the nights
                where I was fighting with myself for you,
                where I knew it's hurting me
                but I was not letting go
                because somehow the pain,
                the ache was connecting me to you.
            </p>

            <p>
                If you think there will be someone else
                <br>
                Then you should know I will never let anyone touch me
                <br>
                Not my body, not my skin, not my heart
                <br>
                I will always, always preserve it for you
            </p>

            <p>
                And if you think I can't wait for you longer
                <br>
                Then my darling, know this
                <br>
                I can wait more than time,
                I can endure centuries in your love
                <br>
                Whenever you come back,
                you will be finding me waiting
                <br>
                Not me, but something of me, always.
            </p>
        `;
    }
        if (number === 4) {

        document.querySelector(".poem-view").style.background = "#241b20";

        poemTitle.innerHTML = "I Wanted To Be Loved";

        poemText.innerHTML = `
            <p>
                I must admit that I wanted to be loved
                <br>
                So badly.
            </p>

            <p>
                I told myself that I don't want it.
                <br>
                I told people that I don't want it.
                <br><br>
                But in the end I wanted to be cherished,
                admired, appreciated
                and deeply loved.
            </p>

            <p>
                I wanted to know how it feels
                to be someone's favourite.
                <br>
                How it feels like when someone cries for you.
                <br>
                Someone waits for you.
            </p>

            <p>
                I wanted to know...
                <br>
                I wanted to feel it.
            </p>

            <p>
                The brightness in someone's eyes when they see me.
                <br>
                Or how soft their touch becomes
                when they touch me.
            </p>

            <p>
                I always wanted to know it.
                <br>
                How it feels when someone says
                they love you
                and you know they meant it.
            </p>
        `;
    }
        if (number === 5) {

        document.querySelector(".poem-view").style.background = "#1d2026";

        poemTitle.innerHTML = "I Guess I'll Never Know";

        poemText.innerHTML = `
            <p>
                I guess I will never know
                <br>
                Which side you sleep on the bed
                <br>
                Which mug you prefer to drink coffee from
                <br>
                Do you make any giggling sounds while sleeping?
            </p>

            <p>
                I guess I will never know
                <br>
                How is your handwriting?
                <br>
                Is it too bad to understand
                <br>
                Or too good to acknowledge?
            </p>

            <p>
                I guess I will never know
                <br>
                How your laugh sounds when you are too happy
                <br>
                Do your eyes shine when you see something
                you love?
                <br>
                Can you sing or not?
            </p>

            <p>
                I guess I'll never know
                <br>
                Do you leave vegetables out from your food
                or just eat them too?
                <br>
                Do you like any of your clothes more than
                the other ones?
                <br>
                Do you have any special things that you save somewhere?
            </p>

            <p>
                I guess I'll never know
                <br>
                Do you make your bed right after getting up?
                <br>
                Do you snore?
                <br>
                Do you put both your hands under your chin
                while getting bored?
            </p>

            <p>
                I guess I'll never know
                <br>
                Which shoe you put first
                <br>
                Do you button your shirt upside down
                or down to up?
                <br>
                What colour do you have in your wardrobe the most?
            </p>

            <p>
                I guess
                <br>
                <strong>I will never know.</strong>
            </p>
        `;
    }
        if (number === 6) {

        document.querySelector(".poem-view").style.background = "#21191d";

        poemTitle.innerHTML = "Again, You Got This Wrong";

        poemText.innerHTML = `
            <p>
                Again, you got this wrong.
            </p>

            <p>
                You think losing you is the same as
                <br>
                the sky losing a star,
                <br>
                then getting a new one every night.
            </p>

            <p>
                You think losing you is the same as
                <br>
                the sea losing the shore,
                <br>
                then returning with another wave.
            </p>

            <p>
                You think our separation
                <br>
                is just bodily.
            </p>

            <p>
                Then, my darling,
                <br>
                you are very wrong.
            </p>

            <p>
                Because losing you is like
                <br>
                a flower losing its fragrance.
                <br>
                No matter how much you preserve it,
                <br>
                it will never come back.
            </p>

            <p>
                Losing you is like
                <br>
                cutting the wings of a bird
                <br>
                and then giving it the sky.
            </p>

            <p>
                Losing you is the same as
                <br>
                walking alone through a long desert,
                <br>
                knowing you will never find water.
            </p>

            <p>
                So, my dearest,
            </p>

            <p>
                our separation is not just bodily.
            </p>

            <p>
                It is like someone
                <br>
                cut through my flesh,
                <br>
                tore my heart out,
                <br>
                and burned it.
            </p>
        `;
    }
        if (number === 7) {

        document.querySelector(".poem-view").style.background = "#171d2b";

        poemTitle.innerHTML = "Loving You Is Like…";

        poemText.innerHTML = `
            <p>
                Loving you is
                <br>
                like loving the moon —
                <br>
                beautiful, constant,
                <br>
                but always just out of reach.
            </p>

            <p>
                Loving you is like
                <br>
                I am standing outside a warm house,
                <br>
                watching light through the windows,
                <br>
                while everyone else is inside with you.
            </p>

            <p>
                Loving you is like
                <br>
                I am bleeding all over my body
                <br>
                and want to heal from you,
                <br>
                but you will take your time to come
                <br>
                and I am enjoying the ache of my heart.
            </p>

            <p>
                Loving you is like
                <br>
                I can just read your heart like an open book,
                <br>
                but still I am searching
                <br>
                for that one page
                <br>
                that has my name on it.
            </p>
        `;
    }
        if (number === 8) {

        document.querySelector(".poem-view").style.background = "#201b2b";

        poemTitle.innerHTML = "If Only I Had Enough Vocabulary";

        poemText.innerHTML = `
            <p>
                This sudden feeling hit me
                <br>
                that you don't know,
                <br>
                you know nothing.
            </p>

            <p>
                You don't know
                <br>
                how foolishly, helplessly,
                <br>
                unpredictably, uncontrollably,
                <br>
                genuinely I love you.
            </p>

            <p>
                What if I die right here, right now?
                <br>
                You will never know
                <br>
                how much I carved my heart for you.
            </p>

            <p>
                Oh, if only I had enough vocabulary,
                <br>
                if I knew enough languages,
                <br>
                I would tell you
                <br>
                how vast my love for you is.
            </p>

            <p>
                I hate that I can't explain it in words —
                <br>
                I was never good with words,
                <br>
                and I'm not now either.
            </p>

            <p>
                But I would love to tell you this:
                <br><br>
                if the theory is true
                <br>
                that souls meet first
                <br>
                and then bodies, on this earth,
                <br>
                then I am damn sure
                <br>
                my heart is a part of your soul.
            </p>
        `;
    }
    if (number === 9) {

    document.querySelector(".poem-view").style.background = "#171717";

    poemTitle.innerHTML = "I Love You, I Loved You";

    poemText.innerHTML = `
        <p>
            I love you.
            <br>
            I loved you.
            <br>
            From the parts of me that were still healing.
        </p>

        <p>
            I gave you my good side.
            <br>
            I battled my own scared parts to love you.
        </p>

        <p>
            For only you can touch me,
            without feeling any disgrace,
            <br>
            I plucked my own rotten skin
            and burned it.
        </p>

        <p>
            I fought a war to get to you.
            <br>
            I cleaned my own name
            so it can sound beautiful from your lips.
        </p>

        <p>
            I let my guards down
            so it will get easier for you to pass through.
            <br>
            I let myself shiver,
            break,
            reform,
            be taken,
            replaced,
            and rebuild for you.
        </p>

        <p>
            For your love.
            <br><br>
            Because your love is more precious to me
            than me.
        </p>
    `;
}
if (number === 10) {

    document.querySelector(".poem-view").style.background = "#142326";

    poemTitle.innerHTML = "Two Hearts, Different Shores";

    poemText.innerHTML = `
        <p>
            The space between our birthdays is wide —
            <br>
            enough wide to make us give up,
            <br>
            like two seasons born far apart,
            <br>
            yet somehow meeting under the same sky.
        </p>

        <p>
            And still, despite that long stretch of time,
            <br>
            our hearts found a small, bright bridge to stand on.
        </p>

        <p>
            Between my world and yours,
            <br>
            without touching any other form of life.
        </p>

        <p>
            You and I are two hearts
            <br>
            that learned each other's rhythm,
            <br>
            but were born on different shores.
            <br>
            So the waves let me touch,
            <br>
            but not stay.
        </p>
    `;
}
if (number === 11) {

    document.querySelector(".poem-view").style.background = "#252019";

    poemTitle.innerHTML = "Keep Me Somewhere";

    poemText.innerHTML = `
        <p>
            If you can’t make me your priority,
            <br>
            keep me like a dried flower
            <br>
            pressed inside your favorite book,
            <br>
            so whenever you open it,
            <br>
            you feel that I am there.
        </p>

        <p>
            If you can’t think of me every day,
            <br>
            keep me as your "favorite sunset"
            <br>
            so whenever you watch the sun go down,
            <br>
            you’ll know
            <br>
            I am still there,
            <br>
            well within your reach.
        </p>

        <p>
            If you can’t choose me as your favorite person,
            <br>
            tie me to your favorite song,
            <br>
            so whenever you hear the lyrics,
            <br>
            you feel my presence between the notes.
        </p>

        <p>
            And if you can’t love me—
            <br>
            then let me love you to my core,
            <br>
            so that one day,
            <br>
            when I no longer show up,
            <br>
            it hurts you too.
        </p>
    `;
}
if (number === 12) {

    document.querySelector(".poem-view").style.background = "#1d1b24";

    poemTitle.innerHTML = "The Day We Met";

    poemText.innerHTML = `
        <div class="special-poem-intro">
            <p>
                I wrote this poetry when we met.
                <br>
                I shared it with you.
                <br>
                I don't know if you read it or not,
                <br>
                but you didn't say anything about it.
            </p>

            <p>
                And I hate you for it. 😑
            </p>

            <p>
                Read it, if you want to.
            </p>
        </div>

        <div class="poem-divider">✦　✦　✦</div>

        <div class="actual-poem">
            <p>
                Ever since I got to know you,
                <br>
                I wanted to meet you… to see you… to touch you…
                <br>
                to feel you in the same air.
                <br>
                And we did meet……
            </p>

            <p>
                And when I saw you,
                <br>
                I felt maybe love wasn’t the right term
                <br>
                for what I felt for you.
                <br>
                That day, I found myself in a space
                <br>
                where all my mind could think about was you.
                <br>
                It was like the closer I was to you,
                <br>
                the more I was missing you.
            </p>

            <p>
                The way you held onto me,
                <br>
                the warmth of your arms—
                <br>
                I felt so safe in that moment.
                <br>
                I couldn’t even remember
                <br>
                that I had once been so broken.
                <br>
                Your hand on my cheeks,
                <br>
                the way you kissed my eyes—
                <br>
                I didn’t want to see anything else.
                <br>
                Ohh, if only I could see your
                <br>
                eyes on loop.
                <br>
                And when our breaths became one,
                <br>
                I forgot there was a whole world out there.
            </p>

            <p>
                I wanted to keep feeling like that…
                <br>
                with you… the closeness…
                <br>
                the warmth… the night…
                <br>
                everything… all of it.
                <br>
                But then you left.
            </p>

            <p>
                And then I realized—
                <br>
                falling in love with you wasn’t hard.
                <br>
                Seeing you walk away was.
                <br>
                When our steps started moving
                <br>
                away from each other,
                <br>
                I felt like something inside me
                <br>
                was falling too.
                <br>
                I wanted to stop you.
                <br>
                I wanted you to stay.
            </p>

            <p>
                But that was… is… too much
                <br>
                for both of us.
                <br>
                Because we both know—
                <br>
                I couldn’t have stopped you,
                <br>
                and you couldn’t have stayed.
            </p>
        </div>
    `;
}

    poemView.style.display = "block";
}


function closePoem() {

    const poemView = document.getElementById("poemView");

    poemView.style.display = "none";
}