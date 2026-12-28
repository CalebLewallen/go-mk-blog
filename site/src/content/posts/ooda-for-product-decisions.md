---
title: "OODA Loops in Software Products"
published: false
date: "2026-04-30"
author: "Caleb Lewallen"
topics: [product]
robots: true
summary: "I've spent my entire professional career in tech building B2B products. It's a different mindset than B2C. In many ways I expect it's easier to do -- find a problem someone has in their business th..."
---
I've spent my entire professional career in tech building B2B products. It's a different mindset than B2C. In many ways I expect it's easier to do -- find a problem someone has in their business that can be solved with software, then solve the problem. Pretty straightforward, right?

Except, oftentimes you're solving a problem you want to solve instead of the problem your user is actually trying to solve. There's a graveyard full of failed B2B products that give the illusion of solving problems without actually doing it. Flashy dashboards, cool charts, all sorts of things that look cool in a demo video. How do you know you're addressing a problem?

Many B2C products have a tight feedback mechanism. There's usually more users, so measuring success is creating a hypothesis around a product decision, building something, and then measuring user responses to it.

Some B2B products have that sort of user base, but most I've ever worked on have a *relatively* small user base of high-value users. Many successful B2B products, particularly in the CRE Tech space, only have a few hundred users, a few thousand make you outrageously successful. How can you ensure that the feature you're building is going to solve a problem?

# The OODA Loop
So you've talked to a few users, you've narrowed in on a problem you're **confident** you can solve. But it's a complex problem, it takes time, effort, and a lot of money to make these bets. Our objective is to ensure that the "I have a problem", turns into, "you've solved my problem".

Software is built to process data and extract useful information. Every piece of B2B software does this, and only this. Salesforce takes in data about customers, and gives you information you can use to make decisions. Jira takes in data about work you want to do, and helps you decide what should be done first and go do or build something. This is where OODA can help.

OODA is an acronym. It stands for:

Observe - Take in data, observations, and other information
Orient - Contextualize that information to the problem at hand
Decide - Make a choice about what to do next (including doing nothing)
Act - Execute and carry through on the decision that's been made

It's the basic building blocks of nearly every single decision making process you do in a given day. You observe you're hungry, you orient around the idea that it's lunchtime, you decide you want sushi for lunch, you act by going to pick some up at your favorite restaurant. You're on to the next decision.

Your software has to complete the same loop for your user, else it's not solving the problem. Let's use a real example.

## Financial Software

Let's say you're building financial software that helps a lender make a decision about whether to extend credit. Currently, they do this by taking in an application submitted by an online form. This lands in the inbox of a credit officer as an email. They quickly review the application, do a soft credit pull, and decide whether they want to qualify the applicant for underwriting. If they proceed, they email back and forth with the applicant collecting documents, maybe talk on the phone with them, pull together a package of legal documents, and finally meet with the applicant to sign documents and close the transaction (if anyone reading this is a lending officer, forgive me, I know I'm missing about a million steps).

You'll notice in this that there's not one OODA loop going on here, there's likely a dozen or more small decison loops within the much larger decision to actually extend credit.

Here's the thing, *if your solution doesn't close the loop on all of them*, then you're unlikely to get a high rate of adoption.

## Where OODA can help

If you're evaluating a new feature, or set of features, use OODA to make sure that you've captured the full decision loop.

  1. Observe: Do you collect all of the data your user needs to make a decision? Where does that data come from? How often is it refreshed? How fresh does it need to be in order make a decision?
  2. Orient: Do you bring all of the data together in the right context? Are you expecting a user to connect the dots from what's visible on the page, or do you need to make it more obvious? Under what circumstances is it acceptable to expect the user to connect the dots?
  3. Decide: With the data you've collected, in the context you've oriented it in, what decisions could the user make from that information? How can you help the user record that decision?
  4. Act: Where is the action being taken once a decision has been made? If the action occurs outside your software, is it useful to help them track the decision there?

This decision framework can be formalized in your discovery process, or it can simply be used to help interrogate your process. Keep in mind that there's often multiple decision loops being made. If you're expecting your user to make a decision, make sure you can close the loop.
