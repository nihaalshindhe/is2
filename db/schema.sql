drop table if exists concern_treatments;
drop table if exists packages;
drop table if exists treatments;
drop table if exists concerns;

create table concerns (
                          id integer primary key,
                          name text not null
);

create table treatments (
                            id integer primary key,
                            name text not null,
                            invasiveness text check (invasiveness in ('invasive','non-invasive','minimally-invasive')),
                            typical_downtime_days int not null
);

create table concern_treatments (
                                    concern_id int,
                                    treatment_id int
);

create table packages (
                          id integer primary key,
                          clinic_name text not null,
                          package_name text not null,
                          treatment_id int,
                          price int not null,
                          highlights text
);
