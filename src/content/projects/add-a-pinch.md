---
title: "Add a Pinch"
description: "A Website made using Ruby on Rails"
image: "/images/addapinch.jpg"
github: "https://github.com/SomeshRao007/Add-A-Pinch-website-.git"
order: 11
draft: false
---

Where do you go when you want a recipe you can trust? Add A Pinch is my attempt at one shared place for recipes, reviews and the people who post them.

## The problem

A recipe collection is only useful if you can find things in it and judge them. Without a way to search by person, recipe or ingredient, and to see which dishes are top rated, choosing what to cook means guessing.

## What I built

The key decision was the data model. Ingredients live in their own table and connect to recipes through a join table that also stores the quantity, so searching by ingredient is one join on that table. Reviews carry 0 to 5 stars, each user can review a recipe once, and the top-rated page ranks recipes by average stars and shows the top 8. Users sign up with a password or a Google or GitHub account, and admins get a separate login.

- Ruby on Rails 6.1 on Ruby 3.0.2
- PostgreSQL
- OmniAuth and bcrypt for user sign-in
- ActiveAdmin and Devise for the admin area
- Bootstrap and SCSS

## Where it landed

The hosted copy is at [35.89.123.10:3000](http://35.89.123.10:3000/), where you can create an account and try it. A Procfile starts the Rails server on the port the host assigns, recipe images go to Amazon S3 through Active Storage in production, and RSpec specs check the user model's validations. The AIT community used the hosted copy at the time; I am not sure whether they still do.

What would you add to a shared recipe book first? [See the code on GitHub](https://github.com/SomeshRao007/Add-A-Pinch-website-.git) or ask Jarvis how it works.
