import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {
    Table, Button, Container, FormGroup,
    Modal, ModalHeader, ModalBody, ModalFooter,
} from "reactstrap";

const data = [
    { id: 1, nombre: "Jorge Carranza", correo: "jorge.carranza@tec.mx", tarjeta: "4152-3136-7890-1234", saldo: "15000.00", creditoDisponible: "35000.00" },
    { id: 2, nombre: "Ramon Velez", correo: "ramon.velez@banorte.com", tarjeta: "5421-8765-4321-9876", saldo: "8500.50", creditoDisponible: "21500.50" },
    { id: 3, nombre: "Hugo Sanchez", correo: "hugo.sanchez@madrid.es", tarjeta: "4152-9988-7766-5544", saldo: "25000.00", creditoDisponible: "45000.00" },
    { id: 4, nombre: "Rafael Marquez", correo: "rafa.marquez@barca.es", tarjeta: "5421-1122-3344-5566", saldo: "18900.75", creditoDisponible: "31100.25" },
    { id: 5, nombre: "Carlos Alcaraz", correo: "carlos.alcaraz@tennis.com", tarjeta: "4152-6677-8899-1122", saldo: "12000.00", creditoDisponible: "28000.00" },
    { id: 6, nombre: "N.Djokovic", correo: "novak.djokovic@serbia.rs", tarjeta: "5421-2233-4455-6677", saldo: "30000.00", creditoDisponible: "50000.00" },
    { id: 7, nombre: "Sergio Perez", correo: "checo.perez@cadillac.com", tarjeta: "4152-3344-5566-7788", saldo: "22500.00", creditoDisponible: "47500.00" },
    { id: 8, nombre: "Max Verstapen", correo: "max.verstapen@redbull.com", tarjeta: "5421-4455-6677-8899", saldo: "35000.00", creditoDisponible: "55000.00" },
    { id: 9, nombre: "Carlos Sainz", correo: "carlos.sainz@williams.com", tarjeta: "4152-5566-7788-9900", saldo: "19500.00", creditoDisponible: "40500.00" },
];

class App extends React.Component {
    state = {
        data: data,
        modalActualizar: false,
        modalInsertar: false,
        form: {
            id: "",
            nombre: "",
            correo: "",
            tarjeta: "",
            saldo: "",
            creditoDisponible: "",
        },
    };

    mostrarModalActualizar = (dato) => {
        this.setState({
            form: dato,
            modalActualizar: true,
        });
    };

    cerrarModalActualizar = () => {
        this.setState({ modalActualizar: false });
    };

    mostrarModalInsertar = () => {
        this.setState({
            modalInsertar: true,
        });
    };

    cerrarModalInsertar = () => {
        this.setState({ modalInsertar: false });
    };

    handleChange = (e) => {
        this.setState({
            form: {
                ...this.state.form,
                [e.target.name]: e.target.value,
            },
        });
    };

    insertar = () => {
        var valorNuevo = { ...this.state.form };
        valorNuevo.id = this.state.data.length + 1;
        var lista = this.state.data;
        lista.push(valorNuevo);
        this.setState({ modalInsertar: false, data: lista });
    };

    editar = (dato) => {
        var contador = 0;
        var arreglo = this.state.data;
        arreglo.map((registro) => {
            if (dato.id === registro.id) {
                arreglo[contador].nombre = dato.nombre;
                arreglo[contador].correo = dato.correo;
                arreglo[contador].tarjeta = dato.tarjeta;
                arreglo[contador].saldo = dato.saldo;
                arreglo[contador].creditoDisponible = dato.creditoDisponible;
            }
            contador++;
        });
        this.setState({ data: arreglo, modalActualizar: false });
    };

    eliminar = (dato) => {
        var opcion = window.confirm("Estás Seguro que deseas Eliminar el elemento " + dato.id);
        if (opcion === true) {
            var contador = 0;
            var arreglo = this.state.data;
            arreglo.map((registro) => {
                if (dato.id === registro.id) {
                    arreglo.splice(contador, 1);
                }
                contador++;
            });
            this.setState({ data: arreglo, modalActualizar: false });
        }
    };
//lo puse a cambiar la estructura del return para que quedara con lo respectivo de datos
    render() {
        return (
            <>
                <Container>
                    <br />
                    <h1 style={{ color: 'white', marginBottom: '2rem' }}>Administrador de Tarjetas</h1>
                    <Button color="success" onClick={() => this.mostrarModalInsertar()}>Crear Nueva Tarjeta</Button>
                    <br />
                    <br />
                    <Table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Tarjeta</th>
                                <th>Saldo</th>
                                <th>Crédito Disponible</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.data.map((dato) => (
                                <tr key={dato.id}>
                                    <td>{dato.id}</td>
                                    <td>{dato.nombre}</td>
                                    <td>{dato.correo}</td>
                                    <td>{dato.tarjeta}</td>
                                    <td>${dato.saldo}</td>
                                    <td>${dato.creditoDisponible}</td>
                                    <td>
                                        <Button color="primary" onClick={() => this.mostrarModalActualizar(dato)} >Editar
                                        </Button>{" "}
                                        <Button color="danger" onClick={() => this.eliminar(dato)}>Eliminar</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Container>
                <Modal isOpen={this.state.modalInsertar}>
                    <ModalHeader>
                        <div><h3>Insertar Nueva Tarjeta</h3></div>
                    </ModalHeader>
                    <ModalBody>
                        <FormGroup>
                            <label>Id: </label>
                            <input className="form-control" readOnly type="text" value={this.state.data.length + 1} />
                        </FormGroup>
                        <FormGroup>
                            <label>Nombre: </label>
                            <input className="form-control" name="nombre" type="text" onChange={this.handleChange} />
                        </FormGroup>
                        <FormGroup>
                            <label>Correo: </label>
                            <input className="form-control" name="correo" type="email" onChange={this.handleChange} />
                        </FormGroup>
                        <FormGroup>
                            <label>Tarjeta: </label>
                            <input className="form-control" name="tarjeta" type="text" placeholder="1234-5678-9012-3456" onChange={this.handleChange} />
                        </FormGroup>
                        <FormGroup>
                            <label>Saldo: </label>
                            <input className="form-control" name="saldo" type="text" placeholder="0.00" onChange={this.handleChange} />
                        </FormGroup>
                        <FormGroup>
                            <label>Crédito Disponible: </label>
                            <input className="form-control" name="creditoDisponible" type="text" placeholder="0.00" onChange={this.handleChange} />
                        </FormGroup>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onClick={() => this.insertar()} >Insertar </Button>
                        <Button className="btn btn-danger" onClick={() => this.cerrarModalInsertar()}
                        >Cancelar</Button>
                    </ModalFooter>
                </Modal>

                <Modal isOpen={this.state.modalActualizar}>
                    <ModalHeader>
                        <div><h3>Editar Tarjeta</h3></div>
                    </ModalHeader>
                    <ModalBody>
                        <FormGroup>
                            <label> Id:</label>
                            <input className="form-control" readOnly type="text" value={this.state.form.id} />
                        </FormGroup>
                        <FormGroup>
                            <label>Nombre:</label>
                            <input className="form-control" name="nombre" type="text"
                                onChange={this.handleChange} value={this.state.form.nombre} />
                        </FormGroup>
                        <FormGroup>
                            <label>Correo:</label>
                            <input className="form-control" name="correo" type="email"
                                onChange={this.handleChange} value={this.state.form.correo} />
                        </FormGroup>
                        <FormGroup>
                            <label>Tarjeta:</label>
                            <input className="form-control" name="tarjeta" type="text"
                                onChange={this.handleChange} value={this.state.form.tarjeta} />
                        </FormGroup>
                        <FormGroup>
                            <label>Saldo:</label>
                            <input className="form-control" name="saldo" type="text"
                                onChange={this.handleChange} value={this.state.form.saldo} />
                        </FormGroup>
                        <FormGroup>
                            <label>Crédito Disponible:</label>
                            <input className="form-control" name="creditoDisponible" type="text"
                                onChange={this.handleChange} value={this.state.form.creditoDisponible} />
                        </FormGroup>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onClick={() => this.editar(this.state.form)} >
                            Editar</Button>
                        <Button color="danger" onClick={() => this.cerrarModalActualizar()} >
                            Cancelar</Button>
                    </ModalFooter>
                </Modal>

            </>
        );
    }
}

export default App;
