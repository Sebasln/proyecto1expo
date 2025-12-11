import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import NavBar from "./nav_bar";

export default function RegistroForm() {
    const { control, handleSubmit, formState: { errors } } = useForm();
    const [submittedData, setSubmittedData] = useState(null);

    const onSubmit = async (data) => {
        try {
            const userData = {
                id: Date.now(),
                ...data
            };
            const jsonValue = JSON.stringify(userData);
            await AsyncStorage.setItem('userData', jsonValue);
            console.log('Saved data:', userData);
            setSubmittedData(userData);
            alert("Usuario registrado correctamente");
        } catch (e) {
            console.error("Error saving data", e);
            alert("Error al guardar los datos");
        }
    };

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={[styles.container, styles.borderRadius]}>
                <NavBar />

                <LinearGradient
                    style={StyleSheet.flatten([styles.container, styles.borderRadius, { width: '100%' }])}
                    colors={['#12FFF7', 'purple']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Text style={styles.h1}>REGISTRO DE CLIENTE</Text>

                    <View style={{ width: '90%', maxWidth: 500, alignSelf: 'center', padding: 10 }}>
                        <Text style={styles.text}>Rellene el formulario</Text>

                        {/* Nombre */}
                        <Controller
                            control={control}
                            name="nombre"
                            rules={{ required: 'El nombre es obligatorio' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Nombre"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.nombre && <Text style={styles.errorText}>{errors.nombre.message}</Text>}

                        {/* Apellido 1 */}
                        <Controller
                            control={control}
                            name="apellido1"
                            rules={{ required: 'El primer apellido es obligatorio' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Primer Apellido"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.apellido1 && <Text style={styles.errorText}>{errors.apellido1.message}</Text>}

                        {/* Apellido 2 */}
                        <Controller
                            control={control}
                            name="apellido2"
                            rules={{ required: 'El segundo apellido es obligatorio' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Segundo Apellido"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.apellido2 && <Text style={styles.errorText}>{errors.apellido2.message}</Text>}

                        {/* Telefono */}
                        <Controller
                            control={control}
                            name="telefono"
                            rules={{ required: 'El teléfono es obligatorio' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Teléfono"
                                    keyboardType="phone-pad"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.telefono && <Text style={styles.errorText}>{errors.telefono.message}</Text>}

                        {/* Dirección */}
                        <Controller
                            control={control}
                            name="direccion"
                            rules={{ required: 'La dirección es obligatoria' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Dirección"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.direccion && <Text style={styles.errorText}>{errors.direccion.message}</Text>}

                        {/* Email */}
                        <Controller
                            control={control}
                            name="email"
                            rules={{
                                required: 'El email es obligatorio',
                                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email inválido' }
                            }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Email"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

                        {/* Contraseña */}
                        <Controller
                            control={control}
                            name="password"
                            rules={{ required: 'La contraseña es obligatoria' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    secureTextEntry={true}
                                    style={[styles.input, styles.borderRadius]}
                                    placeholder="Contraseña"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

                        <Button title="REGISTRAR" onPress={handleSubmit(onSubmit)} />
                    </View>

                    {submittedData && (
                        <View style={styles.submittedContainer}>
                            <Text style={styles.h4}>Datos Registro:</Text>
                            <Text style={styles.resultText}>Nombre: {submittedData.nombre}</Text>
                            <Text style={styles.resultText}>Email: {submittedData.email}</Text>
                            <Text style={styles.resultText}>ID: {submittedData.id}</Text>
                        </View>
                    )}

                </LinearGradient>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    input: {
        backgroundColor: '#fff',
        borderStyle: 'dotted',
        borderWidth: 2,
        borderColor: 'lightblue',
        height: 40,
        marginBottom: 10,
        padding: 8,
    },
    errorText: {
        color: 'red',
        backgroundColor: '#fff',
        marginBottom: 10,
        padding: 5,
        borderRadius: 5,
    },
    borderRadius: {
        borderRadius: 8,
    },
    button: {
        color: '#fff',
        textDecorationLine: "underline",
        marginHorizontal: 5,
    },
    container: {
        flex: 1,
        padding: 8,
        backgroundColor: '#332c62ff',
        alignItems: 'center',
    },
    h1: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        fontFamily: 'verdana, arial, sans-serif',
    },
    h4: {
        color: 'lightgray',
        fontFamily: 'verdana, arial, sans-serif',
        marginTop: 20,
        fontWeight: 'bold',
    },
    resultText: {
        color: 'white',
    },
    nav_bar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        padding: 10,
        marginBottom: 10,
    },
    text: {
        padding: 12,
        color: '#fff',
        textAlign: 'center',
    },
    submittedContainer: {
        marginTop: 20,
        padding: 10,
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 8,
        width: '100%',
    },
});
