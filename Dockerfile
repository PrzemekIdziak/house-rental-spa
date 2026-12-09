FROM eclipse-temurin:21
WORKDIR /usr/app
COPY ./static-content ./static-content
COPY ./build/libs ./libs
EXPOSE 8080
CMD ["java", "-jar", "./libs/2526-2-LEIC43D-G04.jar"]